
import { useState } from "react";
import image1 from "../../assets/images/poert1.png";
import image2 from "../../assets/images/port2.png";
import image3 from "../../assets/images/port3.png";

export default function Portfolio() {

  const [selectedImage, setSelectedImage] = useState(null);

 
  const handleImageClick = (img) => {
    setSelectedImage(img);
  };

  const handleClose = () => {
    setSelectedImage(null);
  };

 
  const images = [image1, image2, image3, image1, image2, image3];

  return (
    <>
      <div className="min-vh-100">
        <div className="container py-5">
          <div className="row pt-150">
            <div className="col-md-12 py-5 d-flex flex-column text-Blue-Gray">
              <h2 className="text-center text-uppercase fs-1 fw-bold">
                portfolio component
              </h2>

              <div className="d-flex justify-content-center">
                <div>-------------</div>
                <div>
                  <i className="fa-solid fa-star"></i>
                </div>
                <div>-------------</div>
              </div>
            </div>
          </div>

          <div className="row g-5">
            {images.map((img, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div
                  className="item position-relative"
                  onClick={() => handleImageClick(img)}
                  
                >
                  <img src={img} alt={`Portfolio ${index}`} className="w-100 rounded-2" />
                  <div className="item-icon text-center position-absolute d-flex justify-content-center align-items-center top-0 bottom-0 start-0 end-0 w-100">
                    <i className="fa-solid fa-plus text-white"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    
      {selectedImage && (
        <div
          className="light-container position-fixed top-0 start-0  d-flex justify-content-center align-items-center"
         
          onClick={handleClose}
        >
          <div className="light-box">
            <img
              src={selectedImage}
              alt="Selected"
              className="rounded-3"
           
            />
        
          </div>
        </div>
      )}
    </>
  );
}
