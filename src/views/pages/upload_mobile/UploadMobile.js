import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PageLayout from "examples/LayoutContainers/PageLayout";
import styles from './UploadMobile.module.css';
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import RotateRightIcon from '@mui/icons-material/RotateRight';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import CircularProgress from '@mui/material/CircularProgress';

const UploadMobile = () => {
  const { application_id, user_id, type } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [uploadSrc, setUploadSrc] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [showCropDialog, setShowCropDialog] = useState(false);
  const [rotation, setRotation] = useState(0);
  const cropperRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file.type && file.type.split('/')[0] !== 'image') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        setOriginalImage(e.target.result);
        setUploadSrc(e.target.result);
        setShowCropDialog(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageClick = () => {
    setUploadSrc(originalImage);
    setShowCropDialog(true);
  };

  const handleCrop = () => {
    const imageElement = cropperRef.current;
    const cropper = imageElement.cropper;
    const croppedCanvas = cropper.getCroppedCanvas();
    setImage(croppedCanvas.toDataURL());
    setShowCropDialog(false);
  };

  const handleRotate = (angle) => {
    const imageElement = cropperRef.current;
    const cropper = imageElement.cropper;
    cropper.rotate(angle);
    setRotation((prevRotation) => prevRotation + angle);
  };

  const upload = async () => {
    setIsLoading(true);
    let data = {
      application_id: application_id,
      user_id: user_id,
      type: type,
      image: image,
    };
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    };

    await fetch(`${BASE_URL}/mobile_upload/upload`, requestOptions)
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          toast.success('Uploaded Successfully');
          setTimeout(() => {
            window.close();
          }, 3000); // Delay the window.close() call by 3 seconds
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      });
  };

  return (
    <>
      <ToastContainer />
      <div className={styles.container}>
        <PageLayout>
          <div className="container mt-5">
            <h1>Upload from Mobile</h1>
            <div className="mb-3">
              <input
                className="form-control"
                type="file"
                accept="image/*,application/pdf"
                onChange={handleImageUpload}
              />
            </div>
            {image && (
              <div>
                <h2>Preview</h2>
                <img 
                  src={image} 
                  alt="Uploaded" 
                  className="img-fluid" 
                  onClick={handleImageClick} 
                  style={{ cursor: 'pointer' }} 
                />
              </div>
            )}
            <button className="btn btn-primary mt-3" onClick={upload} disabled={isLoading}>
             {isLoading ? <CircularProgress color="inherit" size={24} /> : 'Upload'}
            </button>
          </div>
          <Dialog
            open={showCropDialog}
            onClose={() => setShowCropDialog(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            fullWidth
          >
            <DialogTitle id="alert-dialog-title">Crop Image</DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                <Cropper
                  src={uploadSrc}
                  style={{ height: 400, width: "100%" }}
                  initialAspectRatio={1}
                  guides={true}
                  ref={cropperRef}
                />
                <div className="d-flex justify-content-between mt-2">
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => handleRotate(-90)} 
                  >
                    <RotateLeftIcon />
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => handleRotate(90)} 
                  >
                    <RotateRightIcon />
                  </button>
                </div>
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <button className="btn btn-secondary" onClick={() => setShowCropDialog(false)}>Cancel</button>
              <button className='btn btn-primary' onClick={handleCrop} autoFocus>
                Crop
              </button>
            </DialogActions>
          </Dialog>
        </PageLayout>
      </div>
    </>
  );
};

export default UploadMobile;
