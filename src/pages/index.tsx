import React, { useState } from "react";
import FormField from "./lib/components/form/FormField";
import UserDetailsForm from "./lib/forms/UserDetailsForm";
import { useDispatch, useSelector } from "react-redux";
import FormButton from "./lib/components/form/FormButton";
import { deletesuer } from "./lib/redux/userSlice";

export default function Home() {
  const dispatch = useDispatch();
  const userDetails = useSelector((state) => state);

  const [openForm, setOpenForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [defaultValues, setDefaultValues] = useState({});
  console.log("defaultValues", defaultValues);

  return (
    <div>
      <FormButton
        onClick={() => {
          setDefaultValues({});
          setOpenForm(true);
        }}
      >
        Add User
      </FormButton>
      <div>User list</div>
      {userDetails?.user?.userData.map((d) => {
        return (
          <div key={d.id}>
            <div>
              <p>{d.firstName}</p>
              <p>{d.email}</p>
              <p>{d.phone}</p>
            </div>
            <div>
              <FormButton
                onClick={() => dispatch(deletesuer(d.id))}
                variant="cancel"
              >
                Delete
              </FormButton>
              <FormButton
                onClick={() => {
                  setDefaultValues(d);
                  setEditId(d.id);
                  setOpenForm(true);
                }}
              >
                Edit
              </FormButton>
            </div>
          </div>
        );
      })}

      {openForm && (
        <UserDetailsForm
          setOpenForm={setOpenForm}
          editId={editId}
          setEditId={setEditId}
          userDefaultDetails={defaultValues}
        />
      )}
    </div>
  );
}
