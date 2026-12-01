// Public YouTube videos about our own products (Homelab Twin, DC Sim) that pages may embed with <YouTube id="…" />.
// Only videos already published on the channel; titles and dates as on YouTube (yt-dlp, 1 December 2026).
// Thumbnails are copied into public/media/yt/<id>.jpg so nothing loads from YouTube until the visitor presses play.
export interface YtVideo { title: string; description: string; uploadDate: string; seconds: number }

export const YT: Record<string, YtVideo> = {
  aCY1sh6xJq4: {
    title: 'I found a tool that builds my homelab in 3D from a spreadsheet | My homelab, twinned ep. 1',
    description: 'A homelab kept in a spreadsheet (devices, watts, ports, which cable goes where) is built in 3D by Homelab Twin: every device in its slot, every cable, every watt and an estimate of the monthly bill. Then a NAS is added as one new row and the sheet is imported again.',
    uploadDate: '2026-10-25', seconds: 241,
  },
  xaux4e0xZ70: {
    title: 'The 10 most upvoted homelabs of 2026 (so far), rebuilt in 3D',
    description: 'The ten most upvoted homelab builds posted to r/homelab in 2026, rebuilt in 3D in Homelab Twin from the hardware lists their owners published: what each one draws, what it costs per month and how long its UPS lasts.',
    uploadDate: '2026-10-18', seconds: 557,
  },
  lgvTsZ6uRLY: {
    title: 'The 5 Biggest Clouds on Earth, Mapped Across Continents (and What Happens When We Cut a Link)',
    description: 'Azure, Oracle, Google Cloud, AWS and Alibaba Cloud, ranked by the number of regions each provider lists. Each network is flown on the DC Sim earth, then one ocean or continental link is cut to show where the traffic goes.',
    uploadDate: '2026-10-24', seconds: 230,
  },
  SnrIXXvw8LM: {
    title: 'The 5 Craziest Data Centers: Inside Mountains, Under the Sea, on the Moon and in Orbit',
    description: 'A countdown of five unusual data center sites, from inside a mountain to orbit, each compared with the largest site modelled in DC Sim: an imagined 5 GW AI factory.',
    uploadDate: '2026-10-23', seconds: 257,
  },
};

export const ytDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
export const ytClock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
