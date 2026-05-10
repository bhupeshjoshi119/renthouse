/**
 * Dark Mode Wrapper Component
 * Automatically applies dark mode styles to all children
 * Usage: Wrap any component with this to make it dark mode compatible
 */

const DarkModeWrapper = ({ children, className = "" }) => {
  return (
    <div className={`
      dark:bg-black 
      dark:text-white 
      ${className}
    `}>
      <style jsx>{`
        .dark h1, .dark h2, .dark h3, .dark h4, .dark h5, .dark h6 {
          color: white !important;
        }
        .dark p, .dark span, .dark div {
          color: white !important;
        }
        .dark a {
          color: #60a5fa !important;
        }
        .dark button {
          color: white !important;
        }
      `}</style>
      {children}
    </div>
  );
};

export default DarkModeWrapper;
