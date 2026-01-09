import React from "react";
import FormContainer from "../containers/FormContainer";
import Form from "@rjsf/core";
import validator from "@rjsf/validator-ajv8";
import { Theme as Bootstrap4Theme } from "@rjsf/bootstrap-4";
import { useParams } from "react-router";
import { v4 as uuidv4 } from "uuid";
import { saveWorker, fetchWorkerByUUID } from "../api/database";
import widgets from "../schema/widgets";
import templates from "../schema/templates";
import fields from "../schema/fields";
import uiSchema from "../schema/workerUiSchema.json";
import schema from "../schema/workerSchema.json";

const WorkerForm = () => {
  const { uuid } = useParams();
  const [formData, setFormData] = React.useState({});
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async ({ formData }) => {
    setSubmitting(true);
    try {
      const result = await saveWorker({
        formData: {
          uuid: uuidv4(),
          ...formData,
        },
      });

      console.log({ result });
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  React.useEffect(() => {
    if (uuid) {
      fetchWorkerByUUID(uuid).then((worker) => {
        setFormData({ ...worker.data, fullName: worker.fullName });
        console.log("Editing worker with UUID:", uuid);
      });
    }
  }, [uuid]);

  return (
    <FormContainer>
      <Form
        schema={schema}
        uiSchema={uiSchema}
        formData={formData}
        validator={validator}
        theme={Bootstrap4Theme}
        // onChange={({ formData }) => setFormData(formData)}
        onSubmit={handleSubmit}
        disabled={submitting}
        widgets={widgets}
        templates={templates}
        fields={fields}
      >
        <div className="float-right w-100 px-2">
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save to Baserow"}
          </button>
        </div>
      </Form>
    </FormContainer>
  );
};

export default WorkerForm;
