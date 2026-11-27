import { useFormik } from "formik";

export function FormikDemo() 
{
  const formik = useFormik({
    initialValues: {
      UserName: "",
      Mobile: "",
      City: "",
    },

    onSubmit: (formData) => {
      console.log(formData);
    },
  });

  return (
    <div className="container-fluid">
        
      <form onSubmit={formik.handleSubmit}>
        <h3>Register User</h3>
        <dl>
          <dt>User Name</dt>
          <dd>
            <input type="text" onChange={formik.handleChange} name="UserName" />
          </dd>
          <dt>Mobile</dt>

          <dd>
            <input type="text" onChange={formik.handleChange} name="Mobile" />
          </dd>
          <dt>City</dt>

          <dd>
            <select onChange={formik.handleChange} name="City">
              <option value="-1">Select City</option>
              <option value="Delhi">Delhi</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
          </dd>
        </dl>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
