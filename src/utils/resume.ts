import { RESUME_URL, SOCIAL_LINKS } from '../data/portfolioData';

export function handleResumeDownload(onNotify: (msg: string) => void) {
  if (RESUME_URL) {
    const link = document.createElement('a');
    link.href = RESUME_URL;
    link.download = 'Ritheshwaran_M_Resume.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }
  onNotify(`Resume PDF is not uploaded yet. Email ${SOCIAL_LINKS.email} to request a copy.`);
}
