// src/pages/Admin/EditSellCTA.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AdminLayout from "./AdminLayout.jsx";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleGetAdminContentItemFunction, handleUpdateAdminContentFunction } from "/src/api.js";

const editSellCtaSchema = z.object({
  heading: z.string().min(1, "Heading is required"),
  description: z.string().min(1, "Description is required"),
  buttonText: z.string().min(1, "Button Text is required"),
  buttonLink: z.string().min(1, "Button Destination/Link is required"),
  status: z.string().min(1, "Status is required"),
});

export default function EditSellCTA() {
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValues,
  } = useForm({
    resolver: zodResolver(editSellCtaSchema),
  });

  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await handleGetAdminContentItemFunction("SellCTA", id);
        setValues(response.data.data || response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load content");
      }
    };
    loadContent();
  }, [id, setValues]);

  const handleMySubmissionFormFunction = async (data) => {
    setMessage("");
    setError("");
    try {
      await handleUpdateAdminContentFunction("SellCTA", id, data);
      setMessage("Changes saved successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save changes.");
    }
  };

  return (
    <AdminLayout activePage="sell-cta">
      <section className="admin-form-card">
        <h2>Edit Sell CTA</h2>
        <p>Update this Sell CTA's details.</p>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <form className="admin-form" onSubmit={handleSubmit(handleMySubmissionFormFunction)}>
          <div className="form-group">
            <label className={errors.heading ? "label-alert" : ""}>{errors.heading?.message}</label>
            <input type="text" className={errors.heading ? "input-alert" : ""} {...register("heading")} />
          </div>

          <div className="form-group">
            <label className={errors.description ? "label-alert" : ""}>{errors.description?.message}</label>
            <textarea className={errors.description ? "input-alert" : ""} {...register("description")}></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className={errors.buttonText ? "label-alert" : ""}>{errors.buttonText?.message}</label>
              <input type="text" className={errors.buttonText ? "input-alert" : ""} {...register("buttonText")} />
            </div>

            <div className="form-group">
              <label className={errors.buttonLink ? "label-alert" : ""}>{errors.buttonLink?.message}</label>
              <input type="text" className={errors.buttonLink ? "input-alert" : ""} {...register("buttonLink")} />
            </div>
          </div>

          <div className="form-group">
            <label className={errors.status ? "label-alert" : ""}>{errors.status?.message}</label>
            <select className={errors.status ? "input-alert" : ""} {...register("status")}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="form-actions">
            <Link to="/admin/sell-cta" className="btn-admin btn-admin-outline">Cancel</Link>
            <button type="submit" className="btn-admin btn-admin-primary">
              <i className="bi bi-check-lg"></i>
              Save Changes
            </button>
          </div>
        </form>
      </section>
    </AdminLayout>
  );
}
