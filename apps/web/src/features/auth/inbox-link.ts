/** For well-known email providers, a button that opens their inbox. Anything else gets no button. */
const PROVIDERS = [
    { test: /@(gmail|googlemail)\.com$/i, name: "Gmail", url: "https://mail.google.com/" },
    { test: /@(outlook|hotmail|live|msn)\./i, name: "Outlook", url: "https://outlook.live.com/mail/" },
    { test: /@(yahoo|ymail|rocketmail)\./i, name: "Yahoo Mail", url: "https://mail.yahoo.com/" },
    { test: /@(icloud|me|mac)\.com$/i, name: "iCloud Mail", url: "https://www.icloud.com/mail" },
  ];
  
  export function inboxLink(email: string | null): { name: string; url: string } | null {
    if (!email) return null;
    const hit = PROVIDERS.find((p) => p.test.test(email));
    return hit ? { name: hit.name, url: hit.url } : null;
  }