import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import "./Gallery.css";

import Photo from "./Photo";
import { slides } from "../../../../ImagesData";

import {
  Captions,
  Download,
  Fullscreen,
  Thumbnails,
  Zoom,
} from "yet-another-react-lightbox/plugins";

import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { FaLessThan, FaGreaterThan } from "react-icons/fa6";

function Gallery() {
  const [index, setIndex] = useState<number>(-1);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 8;

  const totalPages = Math.ceil(slides.length / postsPerPage);
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentSlides = slides.slice(indexOfFirst, indexOfLast);

  const goToPrevious = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const goToNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  return (
    <div>
      <Photo data={currentSlides} onClick={(i) => setIndex(indexOfFirst + i)} />

      <Lightbox
        plugins={[Captions, Download, Fullscreen, Zoom, Thumbnails]}
        index={index}
        open={index >= 0}
        close={() => setIndex(-1)}
        slides={slides}
        toolbar={{
          buttons: [
            "fullscreen",
            "zoom",
            "download",
            <button
              key="copy-url"
              type="button"
              className="yarl__button"
              onClick={() => {
                const url = slides[index]?.src;
                if (url) {
                  navigator.clipboard.writeText(url);
                  alert("Copied URL to clipboard!");
                }
              }}
              style={{
                padding: "8px 12px",
                backgroundColor: "#000",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Copy URL
            </button>,
            "close",
          ],
        }}
      />

      <div
        className="pagination-buttons"
        style={{ marginTop: "20px", textAlign: "center" }}
      >
        <button
          className="btn btn-secondary"
          onClick={goToPrevious}
          disabled={currentPage === 1}
          style={{ marginRight: "10px" }}
        >
          <FaLessThan />
        </button>
        <span className="page-number">
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="btn btn-secondary"
          onClick={goToNext}
          disabled={currentPage === totalPages}
          style={{ marginLeft: "10px" }}
        >
          <FaGreaterThan />
        </button>
      </div>
    </div>
  );
}

export default Gallery;
