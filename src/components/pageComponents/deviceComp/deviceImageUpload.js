import React, { useState } from "react";
import { setImage } from "../../../redux/deviceSlice";
import { useDispatch } from "react-redux";
import "./imageUpload.scss";

function DeviceImageUpload({ item, index }) {
  const dispatch = useDispatch();
  const [loadingIndex, setLoadingIndex] = useState(null);

  const handleImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("File size should be less than 2MB.");
      return;
    }

    setLoadingIndex(index);

    const reader = new FileReader();
    reader.onloadend = () => {
      dispatch(setImage({ index, base64: reader.result }));
      setLoadingIndex(null);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="image-upload-section">
      <label>Upload an image of the device</label>

      {!item.image && loadingIndex !== index && (
        <label className="upload-box">
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleImageUpload(e, index)}
          />
          <span>Click to upload</span>
        </label>
      )}

      {loadingIndex === index && <div className="image-loader"></div>}

      {item.image && (
        <div className="preview-container fade-blur">
          <img src={item.image} alt="device" className="preview-img" />

          <button
            className="remove-btn"
            onClick={() => dispatch(setImage({ index, base64: "" }))}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

export default DeviceImageUpload;
