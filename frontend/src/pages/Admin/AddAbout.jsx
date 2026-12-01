// src/pages/Admin/AddAbout.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import AdminLayout from "../Admin/AdminLayout.jsx";
import "../../styles/Dashboard/addproduct.css";
import { useNavigate } from "react-router-dom";
import { handleAddAdminContentFunction } from "/src/api.js";
import { imageFileToDataUrl } from "../../utils/image.js";

// 1. Zod Validation Schema for Add About Form
const aboutSchema = z.object({
  pageTitle: z.string().min(1, "Page Title is required"),
  shortIntro: z.string().min(1, "Short Intro is required"),
  ourStory: z.string().min(1, "Our Story is required"),
  mission: z.string().min(1, "Mission is required"),
  vision: z.string().min(1, "Vision is required"),
  values: z.string().min(1, "Values are required"),
  aboutImage: z.string().optional(),
});

export default function AddAbout() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [aboutImage, setAboutImage] = useState("");
  // 2. Connect Zod to react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(aboutSchema),
  });

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setError("");
      setAboutImage(
        await imageFileToDataUrl(file, {
          maxWidth: 1200,
          maxHeight: 900,
          quality: 0.8,
        })
      );
    } catch (err) {
      setError(err.message || "Please select a valid image file.");
    }
  };

  // 3. Function to log valid submitted data
  const handleMySubmissionFormFunction = async (data) => {
    setMessage("");
    setError("");
    try {
      await handleAddAdminContentFunction("About", { ...data, aboutImage });
      setMessage("About content added successfully.");
      setTimeout(() => navigate("/admin/about"), 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add about content.");
    }
  };

  return (
    <AdminLayout activePage="about">
      <section className="product-form-card">
        <h1>Add About Content</h1>
        <p>Create content for the About Us page.</p>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <form
          className="product-form"
          onSubmit={handleSubmit(handleMySubmissionFormFunction)}
          method="POST"
        >
          {/* Page Title */}
          <div className="form-group">
            <label className={errors.pageTitle ? "label-alert" : ""}>
              {errors.pageTitle?.message}
            </label>
            <input
              type="text"
              className={errors.pageTitle ? "input-alert" : ""}
              placeholder="e.g. Who We Are"
              {...register("pageTitle")}
            />
          </div>

          {/* Short Intro */}
          <div className="form-group">
            <label className={errors.shortIntro ? "label-alert" : ""}>
              {errors.shortIntro?.message}
            </label>
            <textarea
              className={errors.shortIntro ? "input-alert" : ""}
              placeholder="Short introduction shown at the top of About page..."
              {...register("shortIntro")}
            ></textarea>
          </div>

          {/* Our Story */}
          <div className="form-group">
            <label className={errors.ourStory ? "label-alert" : ""}>
              {errors.ourStory?.message}
            </label>
            <textarea
              className={errors.ourStory ? "input-alert" : ""}
              placeholder="Write the story of CampusBazaar..."
              {...register("ourStory")}
            ></textarea>
          </div>

          {/* Mission */}
          <div className="form-group">
            <label className={errors.mission ? "label-alert" : ""}>
              {errors.mission?.message}
            </label>
            <textarea
              className={errors.mission ? "input-alert" : ""}
              placeholder="Our mission..."
              {...register("mission")}
            ></textarea>
          </div>

          {/* Vision & Values Row */}
          <div className="form-row">
            <div className="form-group">
              <label className={errors.vision ? "label-alert" : ""}>
                {errors.vision?.message}
              </label>
              <textarea
                className={errors.vision ? "input-alert" : ""}
                placeholder="Our vision..."
                {...register("vision")}
              ></textarea>
            </div>

            <div className="form-group">
              <label className={errors.values ? "label-alert" : ""}>
                {errors.values?.message}
              </label>
              <textarea
                className={errors.values ? "input-alert" : ""}
                placeholder="Our values..."
                {...register("values")}
              ></textarea>
            </div>
          </div>

          {/* About Image */}
          <div className="form-group">
            <label>About Image</label>
            <label className="upload-box">
              <i className="bi bi-cloud-arrow-up"></i>
              {aboutImage ? "Change about image" : "Drag & drop image or click to upload"}
              <input type="file" accept="image/*" hidden onChange={handleImageChange} />
            </label>
            {aboutImage && <img src={aboutImage} alt="About preview" style={{ marginTop: 12, maxWidth: 280, borderRadius: 8 }} />}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <i className="bi bi-check-lg"></i>
              Save About
            </button>
          </div>
        </form>
      </section>
    </AdminLayout>
  );
}
