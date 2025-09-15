import React, { useState } from "react";
import Modal from "../components/ui/Modal";
import FormSelect from "../components/form/FormSelect";
import { DEGREE_DATA } from "../data/globalData";
import FormField from "../components/form/FormField";
import FormButton from "../components/form/FormButton";
import { EducationFormProps } from "../types/globalTypes";

const EducationForm = ({
  isOpen,
  onClose,
  educationDetails,
  setEducationDetails,
}: EducationFormProps) => {
  const [educationData, setEducationdata] = useState({});

  const handleAddEducation = () => {
    if (
      !educationData.degree ||
      !educationData.degree ||
      !educationData.college_start_year ||
      !educationData.college_start_year
    ) {
      return;
    }
    setEducationDetails([...educationDetails, educationData]);
    onClose();
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Education Form">
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-medium">Education Form Content</h3>
        <FormSelect
          onChange={(value) =>
            setEducationdata({ ...educationData, degree: value })
          }
          options={DEGREE_DATA}
          label="Degree"
          name="degree"
        />
        <FormField
          onchange={(value) =>
            setEducationdata({ ...educationData, college: value })
          }
          label="College"
          name="college"
        />
        <FormField
          onchange={(value) =>
            setEducationdata({ ...educationData, college_start_year: value })
          }
          label="Start year"
          name="college_start_year"
          type="date"
        />
        <FormField
          onchange={(value) =>
            setEducationdata({ ...educationData, college_start_year: value })
          }
          label="End year"
          name="college_end_year"
          type="date"
        />
        <div className="flex justify-end gap-4 mt-4">
          <FormButton onClick={onClose} type="button" variant="cancel">
            Cancel
          </FormButton>
          <FormButton type="button" onClick={handleAddEducation}>
            Add
          </FormButton>
        </div>
      </div>
    </Modal>
  );
};

export default EducationForm;
