// src/pages/admin/AddHero.jsx
import {Link} from "react-router-dom";
import AdminLayout from "../../pages/Admin/AdminLayout.jsx";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { handleAddAdminContentFunction } from "/src/api.js";
import { imageFileToDataUrl } from "../../utils/image.js";

// Zod Validation Schema for Add Hero Form
const heroSchema = z.object({
  smallLabel: z.string().min(1, "Small Label is required"),
  titleLine1: z.string().min(1, "Title Line 1 is required"),
  titleLine2: z.string().min(1, "Title Line 2 is required"),
  description: z.string().min(1, "Description is required"),
  primaryButtonText: z.string().min(1, "Primary Button Text is required"),
  primaryButtonLink: z.string().optional(),
  secondaryButtonText: z.string().min(1, "Secondary Button Text is required"),
  secondaryButtonLink: z.string().optional(),
  categoryLabels: z.string().optional(),
  heroImage: z.string().optional(),
  status: z.string().min(1, "Status is required"),
});

export default function AddHero() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [heroImage, setHeroImage] = useState("");
  // Connect Zod to react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(heroSchema),
    defaultValues: {
      primaryButtonLink: "/browse",
      secondaryButtonLink: "/sell",
      categoryLabels: "BUY, SELL, EXCHANGE, CONNECT",
    },
  });

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setError("");
      setHeroImage(
        await imageFileToDataUrl(file, {
          maxWidth: 1600,
          maxHeight: 1000,
          quality: 0.82,
        })
      );
    } catch (err) {
      setError(err.message || "Unable to read image.");
    }
  };

  // Function to log valid submitted data
  const handleMySubmissionFormFunction = async (data) => {
    setMessage("");
    setError("");
    try {
      const payload = {
        ...data,
        heroImage,
        categoryLabels: (data.categoryLabels || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await handleAddAdminContentFunction("Hero", payload);
      setMessage("Hero content added successfully.");
      setTimeout(() => navigate("/admin/hero"), 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add hero content.");
    }
  };

  return (
    <AdminLayout activePage="hero">

      <section className="admin-form-card">

        <h2>Add Hero Content</h2>
        <p>Create new content for the homepage hero section.</p>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <form className="admin-form" onSubmit={handleSubmit(handleMySubmissionFormFunction)}>

          <div className="form-group">
            <label className={errors.smallLabel ? "label-alert" : ""}>
              {errors.smallLabel?.message}
            </label>
            <input
              type="text"
              className={errors.smallLabel ? "input-alert" : ""}
              placeholder={errors.smallLabel ? "Small label is required!" : "e.g. BUY • SELL • EXCHANGE • CONNECT"}
              {...register("smallLabel")}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className={errors.titleLine1 ? "label-alert" : ""}>
                {errors.titleLine1?.message}
              </label>
              <input
                type="text"
                className={errors.titleLine1 ? "input-alert" : ""}
                placeholder={errors.titleLine1 ? "Title line 1 is required!" : "e.g. Your Campus."}
                {...register("titleLine1")}
              />
            </div>

            <div className="form-group">
              <label className={errors.titleLine2 ? "label-alert" : ""}>
                {errors.titleLine2?.message}
              </label>
              <input
                type="text"
                className={errors.titleLine2 ? "input-alert" : ""}
                placeholder={errors.titleLine2 ? "Title line 2 is required!" : "e.g. Your Marketplace."}
                {...register("titleLine2")}
              />
            </div>
          </div>

          <div className="form-group">

            <label className={errors.description ? "label-alert" : ""}>
              {errors.description?.message}
            </label>
            <textarea
              className={errors.description ? "input-alert" : ""}
              placeholder={errors.description ? "Description is required!" : "Short description shown under the heading..."}
              {...register("description")}
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className={errors.primaryButtonText ? "label-alert" : ""}>
                {errors.primaryButtonText?.message}
              </label>
              <input
                type="text"
                className={errors.primaryButtonText ? "input-alert" : ""}
                placeholder={errors.primaryButtonText ? "Primary button text is required!" : "e.g. Explore Marketplace"}
                {...register("primaryButtonText")}
              />
            </div>

            <div className="form-group">
              <label>Primary Button Link</label>
              <input type="text" placeholder="/browse" {...register("primaryButtonLink")} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className={errors.secondaryButtonText ? "label-alert" : ""}>
                {errors.secondaryButtonText?.message}
              </label>
              <input
                type="text"
                className={errors.secondaryButtonText ? "input-alert" : ""}
                placeholder={errors.secondaryButtonText ? "Secondary button text is required!" : "e.g. Sell an Item"}
                {...register("secondaryButtonText")}
              />
            </div>

            <div className="form-group">
              <label>Secondary Button Link</label>
              <input type="text" placeholder="/sell or /dashboard/add-product" {...register("secondaryButtonLink")} />
            </div>
          </div>

          <div className="form-group">
            <label>Category Labels (comma separated)</label>
            <input type="text" placeholder="BUY, SELL, EXCHANGE, CONNECT" {...register("categoryLabels")} />
          </div>

          <div className="form-group">
            <label className={errors.status ? "label-alert" : ""}>
              {errors.status?.message}
            </label>
            <select
              className={errors.status ? "input-alert" : ""}
              {...register("status")}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="form-group">
            <label>Hero Image</label>
            <label className="upload-box">
              <i className="bi bi-cloud-arrow-up"></i>
              {heroImage ? "Change hero image" : "Click to upload hero image"}
              <input type="file" accept="image/*" hidden onChange={handleImageChange} />
            </label>
            {heroImage && <img src={heroImage} alt="Hero preview" style={{ marginTop: 12, maxWidth: 240, borderRadius: 8 }} />}
          </div>


          <div className="form-actions">
            <Link to="/admin/hero" className="btn-admin btn-admin-outline">
              Cancel
            </Link>
            <button type="submit" className="btn-admin btn-admin-primary">
              <i className="bi bi-check-lg"></i>
              Add Hero
            </button>
          </div>

        </form>

      </section>

    </AdminLayout>
  );
}
