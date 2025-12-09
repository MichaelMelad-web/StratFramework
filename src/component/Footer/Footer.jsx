export default function Footer() {
  return (
    <>
      <footer className="bg-Blue-Gray text-white text-center py-5 ">
        <div className="container py-5 ">
          <div className="row">
            <div className="col-md-4">
              <div>
                <h3>LOCATION</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-md-4">
              <div>
                <h3>AROUND THE WEB</h3>
                <div className=" d-flex justify-content-center">
                  <span className="mx-2 icons  ">
                    <i className="fa-brands fa-facebook   "></i>
                  </span>
                  <span className="mx-2 icons  ">
                    <i className="fa-brands fa-twitter   "></i>
                  </span>
                  <span className="mx-2 icons  ">
                    <i className="fa-brands fa-linkedin-in   "></i>
                  </span>
                  <span className="mx-2 icons  ">
                    <i className="fa-solid fa-globe   "></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div>
                <h3>ABOUT FREELANCER</h3>
                <p>
                  Freelance is a free to use, licensed Bootstrap theme <br /> created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="row ">
        <div className="col-12">
          <div className="d-flex justify-content-center align-items-center py-3 text-white bg-black1">
            <p>Copyright © Your Website 2021</p>
          </div>
        </div>
      </div>
    </>
  );
}
