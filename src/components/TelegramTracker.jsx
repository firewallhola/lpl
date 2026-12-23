'use client'

import { useEffect } from 'react';

export default function TelegramTracker() {
  useEffect(() => {
    const sendTelegramMessage = async () => {
      try {
        const [ipRes, geoRes] = await Promise.all([
          fetch('https://api.ipify.org?format=json'),
          fetch('https://ipapi.co/json/'),
        ]);

        const ipData = await ipRes.json();
        const geoData = await geoRes.json();

        if (document.visibilityState !== 'visible') return;

        const ua = navigator.userAgent.toLowerCase();

        const blockedBots = [
          'bot',
          'crawler',
          'spider',
          'facebookexternalhit',
          'whatsapp',
          'telegrambot',
          'curl',
          'vercel',
        ];

        if (blockedBots.some(bot => ua.includes(bot))) return;

        const screenSize = `${window.screen.width}x${window.screen.height}`;
        const referrer = document.referrer || 'Direct Visit';
        const language = navigator.language || 'Unknown';

        await fetch('/api/notify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: `🚨 <b>NEW VISITOR - LPL Finacial</b>
            
<b>🌍 URL</b>: ${window.location.href}
<b>🕒 Time</b>: ${new Date().toLocaleString()}
<b>📍 IP Address</b>: ${ipData?.ip || 'Unknown'}
<b>📌 Location</b>: ${geoData?.city || 'Unknown'}, ${geoData?.region || ''}, ${geoData?.country_name || 'Unknown'}
<b>🕓 Timezone</b>: ${geoData?.timezone || 'Unknown'}
<b>🌐 ISP</b>: ${geoData?.org || 'Unknown'}
<b>🖥️ Device</b>: ${navigator.userAgent}
<b>📺 Screen</b>: ${screenSize}
<b>🌐 Language</b>: ${language}
<b>🔗 Referrer</b>: ${referrer}`,
            url: window.location.href,
            time: new Date().toLocaleString(),
            ip: ipData?.ip || 'Unknown',
            location: `${geoData?.city || 'Unknown'}, ${geoData?.region || ''}, ${geoData?.country_name || 'Unknown'}`,
            timezone: geoData?.timezone || 'Unknown',
            isp: geoData?.org || 'Unknown',
            device: navigator.userAgent,
            screen: screenSize,
            language,
            referrer,
          }),
        });
      } catch (error) {
        console.error('Notify failed:', error);
      }
    };

    sendTelegramMessage();
  }, []);

  return null;
}
