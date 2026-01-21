export const formatDate = (isoDate: string): string => {
    try {
        const d = new Date(isoDate);
        if (isNaN(d.getTime())) return isoDate;
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    }  
    catch {
        return isoDate;
    }
}

export const ddmmyyyyToISO = (s: string): string => {
    const m = s.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (!m) return "";
    const [, dd, mm, yyyy] = m;
    return `${yyyy.padStart(4, "0")}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
};

export const isoToDDMMYYYY = (s: string): string => {
    const parts = s.split("-");
    if (parts.length === 3) {
        const [yyyy, mm, dd] = parts;
        return `${dd.padStart(2, "0")}-${mm.padStart(2, "0")}-${yyyy}`;
    }
    return "";
};

export const parseAnyDateToTime = (v: string): number => {
    if (!v) return NaN;
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
      const [yyyy, mm, dd] = v.split("-").map(Number);
      return Date.UTC(yyyy, mm - 1, dd);
    }
    const m = v.match(/^(\d{1,2})[-\/](\d{1,2})[-\/](\d{4})$/);
    if (m) {
      const day = Number(m[1]);
      const month = Number(m[2]) - 1;
      const year = Number(m[3]);
      return Date.UTC(year, month, day);
    }
    const t = Date.parse(v);
    return isNaN(t) ? NaN : t;
  };