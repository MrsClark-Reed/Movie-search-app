import React from "react";
import "./footer.css"

function Footer() {
  return (
   <footer className="footer">
      © {new Date().getFullYear()} MovieReview. All rights reserved.
    </footer>
  );
}

export default Footer;