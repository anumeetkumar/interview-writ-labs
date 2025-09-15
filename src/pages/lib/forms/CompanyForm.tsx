import React, { useState } from "react";
import Modal from "../components/ui/Modal";
import FormSelect from "../components/form/FormSelect";
import { COMPANY_DATA } from "../data/globalData";
import FormField from "../components/form/FormField";
import FormButton from "../components/form/FormButton";
import { CompanyFormProps } from "../types/globalTypes";

const CompanyForm = ({
  isOpen,
  onClose,
  companyDetails,
  setCompanyDetails,
}: CompanyFormProps) => {
  const [companyData, setCompanyData] = useState({});

  const handleAddCompanyDetails = () => {
    console.log("companyData", companyData);
    if (
      !companyData.company_name ||
      !companyData.company_start_year ||
      !companyData.company_end_year
    ) {
      return;
    }
    setCompanyDetails([...companyDetails, companyData]);
    onClose();
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Company Form">
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-medium">Company Form Content</h3>
        <FormSelect
          options={COMPANY_DATA}
          label="Company Name"
          name="company_name"
          onChange={(value) => {
            console.log("value", value);
            setCompanyData({ ...companyData, company_name: value });
          }}
        />
        <FormField
          onchange={(value) =>
            setCompanyData({ ...companyData, company_start_year: value })
          }
          label="Start year"
          name="company_start_year"
          type="date"
        />
        <FormField
          onchange={(value) =>
            setCompanyData({ ...companyData, company_end_year: value })
          }
          label="End year"
          name="company_end_year"
          type="date"
        />
        <div className="flex justify-end gap-4 mt-4">
          <FormButton type="button" variant="cancel" onClick={onClose}>
            Cancel
          </FormButton>
          <FormButton type="button" onClick={handleAddCompanyDetails}>
            Add
          </FormButton>
        </div>
      </div>
    </Modal>
  );
};

export default CompanyForm;
