
import "./Contact.css";

export default function Contact() {
  return (
    <section
      
      className="contact min-vh-100 d-flex justify-content-center align-items-center"
    >
      <div className="container">
        <div className="title">
          <h1 className="text-center display-6 fw-bold t-color">
            CONTACT SECTION
          </h1>

          <div className="star-container mt-3 mb-3 d-flex justify-content-center align-items-center">
            <div className="line"></div>
            <i className="fa fa-solid fa-star t-color"></i>
            <div className="line"></div>
          </div>
        </div>

        <div className="w-50 mx-auto">
          <div className="input-container">
            <input
              id="userName"
              type="text"
              className="form-control mt-5 mb-5 border-0 border-bottom"
              placeholder="User Name"
            />
            <label for="userName" className="input-label">
              User Name
            </label>
          </div>
          <div className="input-container">
            <input
              id="userAge"
              type="number"
              className="form-control mb-5 border-0 border-bottom"
              placeholder="User Age"
            />
            <label for="userAge" className="input-label">
              User Age
            </label>
          </div>
          <div className="input-container">
            <input
              id="userEmail"
              type="email"
              className="form-control mb-5 border-0 border-bottom"
              placeholder="User Email"
            />
            <label for="userEmail" className="input-label">
              User Email
            </label>
          </div>
          <div className="input-container">
            <input
              id="userPassword"
              type="password"
              className="form-control mb-4 border-0 border-bottom"
              placeholder="User Password"
            />
            <label for="userPassword" className="input-label">
              User Password
            </label>
          </div>{" "}
          <button className="btn mt-4 text-white  bg-green bg-opacity-75">
            send Message
          </button>
        </div>
      </div>
    </section>
  );
}
