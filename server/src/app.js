import express from "express";
import cors from "cors";
import helmet from "helmet";
import multer from "multer";
import ExcelJS from "exceljs";
import { buildAnalytics } from "./analytics.js";
import path from "path";

const app = express();

app.use(helmet());
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map(origin => origin.trim());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error("Origin not allowed by CORS."));
  }
}));
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    if (path.extname(file.originalname).toLowerCase() !== ".xlsx") {
      return callback(new Error("Only .xlsx files are supported."));
    }
    callback(null, true);
  }
});

function normalizeCell(value) {
  if (value === null || value === undefined) return null;

  if (value instanceof Date) return value.toISOString();

  if (typeof value !== "object") return value;

  if (value.result !== undefined) return normalizeCell(value.result);

  if (value.text !== undefined) return value.text;

  if (Array.isArray(value.richText)) {
    return value.richText.map(part => part.text).join("");
  }

  if (value.hyperlink) return value.text || value.hyperlink;

  if (value.error) return null;

  return String(value);
}

function makeUniqueHeaders(values) {
  const used = new Map();

  return values.map((value, index) => {
    const base = String(value ?? "").trim() || `column_${index + 1}`;
    const count = (used.get(base) || 0) + 1;
    used.set(base, count);
    return count === 1 ? base : `${base}_${count}`;
  });
}


function classifyWorksheet(sheetName, headers) {
  const normalize = value =>
    String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

  const name = normalize(sheetName);
  const normalizedHeaders = headers.map(normalize);

  const rules = [
    {
      category: "connections",
      nameHints: ["connections", "contacts"],
      headerHints: ["first name", "last name", "connected on", "company", "position", "email address"]
    },
    {
      category: "posts",
      nameHints: ["posts", "shares", "content"],
      headerHints: ["post url", "share url", "impressions", "post content", "post title", "published date"]
    },
    {
      category: "comments",
      nameHints: ["comments"],
      headerHints: ["comment", "commented on", "comment text", "comment url"]
    },
    {
      category: "reactions",
      nameHints: ["reactions", "likes"],
      headerHints: ["reaction type", "reacted on", "reaction", "actor name"]
    },
    {
      category: "messages",
      nameHints: ["messages", "inbox"],
      headerHints: ["from", "to", "message body", "conversation id", "sent time"]
    },
    {
      category: "profile",
      nameHints: ["profile", "personal information"],
      headerHints: ["first name", "last name", "headline", "summary", "industry", "public profile url"]
    },
    {
      category: "search_activity",
      nameHints: ["search", "search history"],
      headerHints: ["search query", "searched on", "search date"]
    }
  ];

  const candidates = rules.map(rule => {
    let score = 0;
    const evidence = [];

    if (rule.nameHints.some(hint => name.includes(hint))) {
      score += 2;
      evidence.push("Worksheet name");
    }

    for (const hint of rule.headerHints) {
      if (normalizedHeaders.some(header => header === normalize(hint))) {
        score += 2;
        evidence.push(`Header: ${hint}`);
      }
    }

    return { category: rule.category, score, evidence };
  }).sort((a, b) => b.score - a.score);

  const best = candidates[0];
  const second = candidates[1];

  if (!best || best.score < 3 || best.score === second?.score) {
    return {
      category: "unknown",
      confidence: 0,
      evidence: []
    };
  }

  return {
    category: best.category,
    confidence: Math.min(98, 50 + best.score * 8),
    evidence: best.evidence
  };
}
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "LinkedIn Wrapped API is running!"
  });
});

app.post("/api/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an .xlsx file."
      });
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(req.file.buffer);

    if (workbook.worksheets.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No worksheets were found."
      });
    }

    if (workbook.worksheets.length > 100) {
      return res.status(400).json({
        success: false,
        message: "The workbook has too many worksheets."
      });
    }

    let totalRows = 0;

    const sheets = workbook.worksheets.map(worksheet => {
      let headerRowNumber = 0;

      for (let rowNumber = 1; rowNumber <= Math.min(10, worksheet.rowCount); rowNumber++) {
        const row = worksheet.getRow(rowNumber);
        const filledCells = row.values.slice(1).filter(
          value => value !== null && value !== undefined && String(value).trim() !== ""
        );

        if (filledCells.length >= 2) {
          headerRowNumber = rowNumber;
          break;
        }
      }

      if (!headerRowNumber) {
        return {
          name: worksheet.name,
          headerRow: null,
          headers: [],
          rowCount: 0,
          preview: []
        };
      }

      const headerValues = worksheet.getRow(headerRowNumber).values.slice(1);
      const headers = makeUniqueHeaders(headerValues);
      const preview = [];
      let rowCount = 0;

      worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
        if (rowNumber <= headerRowNumber) return;

        const record = {};
        let hasData = false;

        headers.forEach((header, index) => {
          const value = normalizeCell(row.getCell(index + 1).value);
          record[header] = value;

          if (value !== null && value !== "") hasData = true;
        });

        if (hasData) {
          rowCount++;
          if (preview.length < 5) preview.push(record);
        }
      });

      totalRows += rowCount;

      return {
        name: worksheet.name,
        headerRow: headerRowNumber,
        headers,
        rowCount,
        preview
      };
    });

    const analytics = buildAnalytics(workbook);

    res.json({
      success: true,
      message: "Excel workbook successfully analyzed.",
      analytics,
      filename: req.file.originalname,
      worksheetCount: sheets.length,
      totalRows,
      contents: sheets.map(sheet => ({ name: sheet.name, category: sheet.recognition?.category || "unknown" })),
      sheets
    });

  } catch (error) {
    console.error("Excel parsing error:", error.message);

    res.status(400).json({
      success: false,
      message: "Could not read this Excel workbook. Check that it is a valid .xlsx file."
    });
  }
});

app.use((error, req, res, next) => {
  res.status(400).json({
    success: false,
    message: error.message || "Upload failed."
  });
});

export default app;
