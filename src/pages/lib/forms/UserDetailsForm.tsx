import React, { useEffect } from "react";
import FormField from "../components/form/FormField";
import FormButton from "../components/form/FormButton";
import EducationForm from "./EducationForm";
import CompanyForm from "./CompanyForm";
import { useDispatch, useSelector } from "react-redux";
import { addUser, editUser } from "../redux/userSlice";
interface UserDetails {}

const UserDetailsForm = ({
  setOpenForm,
  editId,
  setEditId,
  userDefaultDetails,
}: {
  setOpenForm: (val: boolean) => void;
  editId: string | null;
  setEditId: (val: string | null) => void;
  userDefaultDetails: UserDetails;
}) => {
  console.log("userDefaultDetails", userDefaultDetails);
  const [educationDetails, setEducationDetails] = React.useState([]);
  const [companyDetails, setCompanyDetails] = React.useState([]);
  const dispatch = useDispatch();
  const [formData, setFormData] = React.useState(userDefaultDetails);
  const userDetails = useSelector((state) => state);
  console.log("formData+++++++", formData);
  const [openEducationform, setOpenEducationForm] = React.useState(false);
  const [openCompanyForm, setOpenCompanyForm] = React.useState(false);

  console.log("educationDetails", educationDetails);
  const hanldeCloseEducationForm = () => {
    setOpenEducationForm(false);
  };
  const hanldeCloseCompanyForm = () => {
    setOpenCompanyForm(false);
  };

  useEffect(() => {
    if (userDefaultDetails) {
      setFormData(userDefaultDetails);
      setEducationDetails(userDefaultDetails.educationDetails || []);
    }
  }, [userDefaultDetails]);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (editId) {
      dispatch(
        editUser({
          ...formData,
          educationDetails,
          companyDetails,
        })
      );
      setEditId(null);
    } else {
      dispatch(
        addUser({
          ...formData,
          educationDetails,
          companyDetails,
          id: new Date().valueOf(),
        })
      );
    }

    setOpenForm(false);
  };

  const handleChange = (value: string, field: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  return (
    <form onSubmit={handleAddUser} className="flex flex-col gap-2 px-10 py-10">
      <FormField
        value={formData.firstName}
        onchange={(val) => handleChange(val, "firstName")}
        label="First Name"
        name="firstName"
      />
      <FormField
        label="Last Name"
        name="lastname"
        onchange={(val) => handleChange(val, "lastname")}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        onchange={(val) => handleChange(val, "email")}
      />
      <FormField
        label="Phone"
        name="phone"
        type="number"
        onchange={(val) => handleChange(val, "number")}
      />
      <FormField
        label="DOB"
        name="dob"
        type="date"
        onchange={(val) => handleChange(val, "date")}
      />
      <FormField
        label="Address"
        name="addresss"
        type="textarea"
        onchange={(val) => handleChange(val, "textarea")}
      />
      <h3 className="text-xl font-medium">Education Details</h3>
      {educationDetails.map((d) => {
        return (
          <div key={d.degree}>
            <p>{d.degree}</p>
            <p>{d.college}</p>
            <div className="flex">
              <p>{d.college_start_year}</p>-<p>{d.college_start_year}</p>
            </div>
          </div>
        );
      })}
      <FormButton onClick={() => setOpenEducationForm(true)}>
        Add Education
      </FormButton>

      <EducationForm
        setEducationDetails={setEducationDetails}
        educationDetails={educationDetails}
        isOpen={openEducationform}
        onClose={hanldeCloseEducationForm}
      />
      <h3 className="text-xl font-medium">Company Details</h3>
      {companyDetails.map((d) => {
        return (
          <div key={d.company_name}>
            <p>{d.company_name}</p>
            <div className="flex">
              <p>{d.company_start_year}</p>-<p>{d.company_start_year}</p>
            </div>
          </div>
        );
      })}
      <FormButton onClick={() => setOpenCompanyForm(true)}>
        Add Company
      </FormButton>
      <CompanyForm
        companyDetails={companyDetails}
        setCompanyDetails={setCompanyDetails}
        isOpen={openCompanyForm}
        onClose={hanldeCloseCompanyForm}
      />
      <div className="flex justify-end gap-4 mt-4">
        <FormButton
          onClick={() => setOpenForm(false)}
          type="button"
          variant="cancel"
        >
          Cancel
        </FormButton>
        <FormButton type="submit">Submit</FormButton>
      </div>
    </form>
  );
};

export default UserDetailsForm;
