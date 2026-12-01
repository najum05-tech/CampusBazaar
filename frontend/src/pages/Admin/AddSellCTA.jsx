// src/pages/Admin/AddSellCTA.jsx
import { Link, useNavigate } from "react-router-dom";
import AdminLayout from "./AdminLayout.jsx";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleAddAdminContentFunction } from "/src/api.js";

const sellCtaSchema = z.object({
  heading: z.string().min(1, "Heading is required"),
  description: z.string().min(1, "Description is required"),
  buttonText: z.string().min(1, "Button Text is required"),
  buttonLink: z.string().min(1, "Button Destination/Link is required"),
  status: z.string().min(1, "Status is required"),
});

export default function AddSellCTA() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(sellCtaSchema),
    defaultValues: { status: "Active", buttonLink: "/sell" },
  });

  const handleMySubmissionFormFunction = async (data) => {
    setMessage("");
    setError("");
    try {
      await handleAddAdminContentFunction("SellCTA", data);
      setMessage("Sell CTA added successfully.");
      setTimeout(() => navigate("/admin/sell-cta"), 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add Sell CTA.");
    }
  };

  return (
    <AdminLayout activePage="sell-cta">
      <section className="admin-form-card">
        <h2>Add New Sell CTA</h2>
        <p>Create content for the homepage Sell CTA section.</p>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <form className="admin-form" onSubmit={handleSubmit(handleMySubmissionFormFunction)}>
          <div className="form-group">
            <label className={errors.heading ? "label-alert" : ""}>{errors.heading?.message}</label>
            <input
              type="text"
              className={errors.heading ? "input-alert" : ""}
              placeholder={errors.heading ? "Heading is required!" : "e.g. Got something to sell?"}
              {...register("heading")}
            />
          </div>

          <div className="form-group">
            <label className={errors.description ? "label-alert" : ""}>{errors.description?.message}</label>
            <textarea
              className={errors.description ? "input-alert" : ""}
              placeholder={errors.description ? "Description is required!" : "Short description..."}
              {...register("description")}
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className={errors.buttonText ? "label-alert" : ""}>{errors.buttonText?.message}</label>
              <input
                type="text"
                className={errors.buttonText ? "input-alert" : ""}
                placeholder={errors.buttonText ? "Button text is required!" : "e.g. Sell an Item"}
                {...register("buttonText")}
              />
            </div>

            <div className="form-group">
              <label className={errors.buttonLink ? "label-alert" : ""}>{errors.buttonLink?.message}</label>
              <input
                type="text"
                className={errors.buttonLink ? "input-alert" : ""}
                placeholder={errors.buttonLink ? "Button link is required!" : "/sell"}
                {...register("buttonLink")}
              />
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
              Add Sell CTA
            </button>
          </div>
        </form>
      </section>
    </AdminLayout>
  );
}
