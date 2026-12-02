export const DEV_INSTAGRAM = 'https://www.instagram.com/7uvshu/?hl=en';

// "Developed by 7uvshu" credit shown in the site and admin footers.
export default function DevCredit({ className = 'dev-credit' }) {
  return (
    <span className={className}>
      Developed by{' '}
      <a href={DEV_INSTAGRAM} target="_blank" rel="noopener noreferrer">
        7uvshu
      </a>
    </span>
  );
}
