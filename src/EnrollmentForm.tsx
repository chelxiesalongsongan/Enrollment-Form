import "./EnrollmentForm.css";
import logo from "./assets/college-logo.png";


function EnrollmentForm() {
  return (
    
    <div className="enrollment-container">
      <div className="header">

        <div className="logo-section">
          <img src={logo} alt="CSA Logo" className="school-logo" />
        </div>

        <div className="header-info">
          <h1>College Enrollment Form</h1>
          <p>
            Complete the registration form with attention to detail
          </p>
        </div>

      </div>

      {/* FORM */}

      <div className="form-content">

        {/* FULL NAME */}

        <div className="form-row">
          <div className="label">Full Name</div>

          <div className="field-group">

            <div className="two-column">
              <div>
                <input type="text" />
                <small>First Name</small>
              </div>

              <div>
                <input type="text" />
                <small>Last Name</small>
              </div>
            </div>

          </div>
        </div>

        {/* ADDRESS */}

        <div className="form-row">
          <div className="label">Address</div>

          <div className="field-group">

            <input type="text" />
            <small>Street Address</small>

            <div className="two-column">

              <div>
                <input type="text" />
                <small>City</small>
              </div>

              <div>
                <input type="text" />
                <small>State/Province</small>
              </div>

            </div>

          </div>
        </div>

        {/* BIRTHDATE */}

        <div className="form-row">
          <div className="label">Birth Date</div>

          <div className="field-group">

            <div className="three-column">

              <div>
                <input type="text" />
                <small>Date</small>
              </div>

              <div>
                <input type="text" />
                <small>Month</small>
              </div>

              <div>
                <input type="text" />
                <small>Year</small>
              </div>

            </div>

          </div>
        </div>

        {/* GENDER */}

        <div className="form-row">
          <div className="label">Gender</div>

          <div className="field-group gender-row">

            <label>
              <input type="checkbox" />
              Male
            </label>

            <label>
              <input type="checkbox" />
              Female
            </label>

            <label>
              <input type="checkbox" />
              N/A
            </label>

          </div>
        </div>

        {/* STUDENT NUMBER */}

        <div className="form-row">
          <div className="label">Student Number</div>

          <div className="field-group">
            <input type="text" />
            <small>Phone Number</small>
          </div>
        </div>

        {/* EMAIL */}

        <div className="form-row">
          <div className="label">Student Email</div>

          <div className="field-group">
            <input type="email" />
            <small>example@example.com</small>
          </div>
        </div>

        {/* COMMENTS */}

        <div className="form-row">
          <div className="label">Additional Comments</div>

          <div className="field-group">
            <textarea rows={5}></textarea>
          </div>
        </div>

      </div>
    </div>
  );
}

export default EnrollmentForm;