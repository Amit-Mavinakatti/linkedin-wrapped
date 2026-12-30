function clean(value) {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") {
    if (value.result !== undefined) return clean(value.result);
    if (value.text !== undefined) return value.text;
    if (Array.isArray(value.richText)) return value.richText.map(p => p.text).join("");
    if (value.hyperlink) return value.text || value.hyperlink;
    return null;
  }
  return value;
}

function number(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (value === null || value === undefined || value === "") return 0;
  const parsed = Number(String(value).replace(/[,%\s]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalize(value) {
  return String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function extractSheet(worksheet) {
  let headerRow = 0;

  for (let i = 1; i <= Math.min(10, worksheet.rowCount); i++) {
    const values = worksheet.getRow(i).values.slice(1);
    if (values.filter(v => v !== null && v !== undefined && String(clean(v) ?? "").trim()).length >= 2) {
      headerRow = i;
      break;
    }
  }

  if (!headerRow) {
    for (let i = 1; i <= Math.min(10, worksheet.rowCount); i++) {
      if (worksheet.getRow(i).values.slice(1).some(v => v !== null && v !== undefined && String(clean(v) ?? "").trim())) {
        headerRow = i;
        break;
      }
    }
  }

  if (!headerRow) return { name: worksheet.name, headers: [], records: [], rawRows: [] };

  const rawHeaders = worksheet.getRow(headerRow).values.slice(1).map(clean);
  const used = new Map();

  const headers = rawHeaders.map((value, index) => {
    const base = String(value ?? "").trim() || `column_${index + 1}`;
    const count = (used.get(base) || 0) + 1;
    used.set(base, count);
    return count === 1 ? base : `${base}_${count}`;
  });

  const records = [];
  const rawRows = [];

  worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber <= headerRow) return;
    const record = {};
    let populated = false;

    headers.forEach((header, index) => {
      const value = clean(row.getCell(index + 1).value);
      record[header] = value;
      if (value !== null && value !== "") populated = true;
    });

    if (populated) {
      records.push(record);
      if (rawRows.length < 8) rawRows.push(record);
    }
  });

  return { name: worksheet.name, headers, records, rawRows };
}

function findHeader(headers, patterns) {
  return headers.find(header => {
    const key = normalize(header);
    return patterns.some(pattern => key.includes(pattern));
  });
}

function getSheet(workbook, name) {
  return workbook.worksheets.find(sheet => normalize(sheet.name) === normalize(name));
}

function parseFollowers(worksheet) {
  if (!worksheet) return { total: null, daily: [] };

  const label = clean(worksheet.getRow(1).getCell(1).value);
  const totalValue = clean(worksheet.getRow(1).getCell(2).value);
  const total = /total followers/i.test(String(label ?? ""))
    ? number(totalValue)
    : null;

  const headers = worksheet.getRow(3).values.slice(1).map(clean);
  const dateIndex = headers.findIndex(v => normalize(v) === "date") + 1;
  const followersIndex = headers.findIndex(v => normalize(v) === "new followers") + 1;
  const daily = [];

  if (dateIndex > 0 && followersIndex > 0) {
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber <= 3) return;
      const date = clean(row.getCell(dateIndex).value);
      const newFollowers = clean(row.getCell(followersIndex).value);
      if (date !== null && date !== "") {
        daily.push({ date, newFollowers: number(newFollowers) });
      }
    });
  }

  return { total, daily };
}

function demographicData(sheet) {
  if (!sheet) return [];

  const categoryHeader = findHeader(sheet.headers, ["top demographics"]);
  const valueHeader = findHeader(sheet.headers, ["value"]);
  const percentageHeader = findHeader(sheet.headers, ["percentage"]);

  return sheet.records.map(row => ({
    category: categoryHeader ? row[categoryHeader] : null,
    value: valueHeader ? row[valueHeader] : null,
    percentage: percentageHeader ? row[percentageHeader] : null
  })).filter(item => item.category || item.value);
}

function getTopPostLists(sheet) {
  if (!sheet) return { engagements: [], impressions: [] };

  const header = name => sheet.headers.find(
    value => normalize(value) === normalize(name)
  );

  const engagementColumns = {
    url: header("Post URL"),
    date: header("Post Publish Date"),
    metric: header("Engagements")
  };

  const impressionColumns = {
    url: header("Post URL_2"),
    date: header("Post Publish Date_2"),
    metric: header("Impressions")
  };

  const collect = columns => {
    if (!columns.url || !columns.metric) return [];

    return sheet.records.map(row => ({
      url: row[columns.url],
      publishedDate: columns.date ? row[columns.date] : null,
      metric: columns.metric === "Engagements" ? "engagements" : "impressions",
      value: number(row[columns.metric])
    }))
    .filter(post => post.url)
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);
  };

  return {
    engagements: collect(engagementColumns),
    impressions: collect(impressionColumns)
  };
}

function buildAnalytics(workbook) {
  const datasets = workbook.worksheets.map(extractSheet);
  const getData = name => datasets.find(
    sheet => normalize(sheet.name) === normalize(name)
  );

  const engagement = getData("ENGAGEMENT");
  const recent = getData("MOST RECENT POSTS");
  const top = getData("TOP POSTS");
  const audience = getData("AUDIENCE DEMOGRAPHICS");
  const content = getData("CONTENT DEMOGRAPHICS");
  const discovery = getData("DISCOVERY");

  const dateHeader = engagement && findHeader(engagement.headers, ["date"]);
  const impressionHeader = engagement && findHeader(engagement.headers, ["impressions"]);
  const engagementHeader = engagement && findHeader(engagement.headers, ["engagements"]);

  const daily = (engagement?.records || []).map(row => ({
    date: dateHeader ? row[dateHeader] : null,
    impressions: impressionHeader ? number(row[impressionHeader]) : 0,
    engagements: engagementHeader ? number(row[engagementHeader]) : 0
  })).filter(row => row.date !== null && row.date !== "");

  const totalImpressions = daily.reduce((sum, row) => sum + row.impressions, 0);
  const totalEngagements = daily.reduce((sum, row) => sum + row.engagements, 0);
  const peakDay = [...daily].sort((a, b) => b.engagements - a.engagements)[0] || null;

  const followerData = parseFollowers(getSheet(workbook, "FOLLOWERS"));
  const topPostLists = getTopPostLists(top);

  const recentUrl = recent && findHeader(recent.headers, ["post url"]);
  const recentDate = recent && findHeader(recent.headers, ["post publish date"]);
  const recentImpressions = recent && findHeader(recent.headers, ["impressions"]);
  const recentType = recent && findHeader(recent.headers, ["post type"]);

  const recentPosts = (recent?.records || []).map(row => ({
    url: recentUrl ? row[recentUrl] : null,
    publishedDate: recentDate ? row[recentDate] : null,
    postType: recentType ? row[recentType] : null,
    impressions: recentImpressions ? number(row[recentImpressions]) : 0
  })).filter(post => post.url);

  return {
    generatedAt: new Date().toISOString(),
    period: discovery?.rawRows || [],
    metrics: {
      totalImpressions,
      totalEngagements,
      engagementRate: totalImpressions
        ? Number(((totalEngagements / totalImpressions) * 100).toFixed(2))
        : null,
      dailyRecords: daily.length,
      latestFollowers: followerData.total,
      newFollowers: followerData.daily.reduce((sum, row) => sum + row.newFollowers, 0),
      followerRecords: followerData.daily.length,
      peakEngagementDay: peakDay
    },
    trends: daily,
    followerTrends: followerData.daily,
    topPosts: topPostLists.engagements,
    topPostsByEngagements: topPostLists.engagements,
    topPostsByImpressions: topPostLists.impressions,
    recentPosts,
    demographics: {
      audience: demographicData(audience),
      content: demographicData(content)
    },
    workbook: datasets.map(sheet => ({
      name: sheet.name,
      records: sheet.records.length,
      headers: sheet.headers
    }))
  };
}

export { buildAnalytics };
