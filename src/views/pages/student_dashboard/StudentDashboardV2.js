import React, { useState, useRef } from 'react';
import { Container, Menu, Icon, Card, Grid } from 'semantic-ui-react';
import { Button, Dialog, DialogTitle, DialogContent, Avatar, Typography, DialogActions, TextField, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit'; // Import the pencil icon
import PageLayout from "examples/LayoutContainers/PageLayout";
import { useNavigate } from "react-router-dom";
import { useParams } from 'react-router-dom';
import Cropper from 'react-cropper';
import 'cropperjs/dist/cropper.css'; // Import the Cropper's styles

const StudentDashboardV2 = () => {
    const navigate = useNavigate();
    const user = JSON.parse(sessionStorage.getItem("user"));
    const token = sessionStorage.getItem("token");
    const BASE_URL = process.env.REACT_APP_BASE_URL;
    const { organization_id } = useParams();
    const [profile, setProfile] = useState({});
    const [openProfileDialog, setOpenProfileDialog] = useState(false);
    const [openEditProfileDialog, setOpenEditProfileDialog] = useState(false);
    const [openChangePasswordDialog, setOpenChangePasswordDialog] = useState(false);
    const [editProfile, setEditProfile] = useState({
        first_name: '',
        last_name: '',
        phone: '',
    });
    const [passwords, setPasswords] = useState({
        current_password: '',
        new_password: ''
    });
    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null); // Preview for the uploaded image
    const [croppedImage, setCroppedImage] = useState(null); // Cropped image after the user confirms crop
    const [openCropModal, setOpenCropModal] = useState(false); // State to open the crop modal

    const fileInputRef = useRef(null); // Create a ref for the hidden file input
    const cropperRef = useRef(null); // Ref for the cropper component

    const fetchProfile = async () => {
        const response = await fetch(`${BASE_URL}/api/auth/get_user_info`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            setProfile(data.user);
            setEditProfile({
                first_name: data.user.first_name,
                last_name: data.user.last_name,
                phone: data.user.phone,
            });
            setImagePreview(data.user.profile_image_url); // Set existing image as preview
        }
    }

    const handleOpenProfileDialog = () => {
        setOpenProfileDialog(true);
        fetchProfile();
    };

    const handleCloseProfileDialog = () => {
        setOpenProfileDialog(false);
    };

    const handleOpenEditProfileDialog = () => {
        setOpenEditProfileDialog(true);
        fetchProfile(); // Preload data for editing
    };

    const handleCloseEditProfileDialog = () => {
        setOpenEditProfileDialog(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditProfile(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Handle image upload
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImage(file);
            setImagePreview(URL.createObjectURL(file)); // Create a preview URL
            setOpenCropModal(true); // Open the crop modal when image is selected
        }
    };

    // Trigger the hidden file input click when pencil icon is clicked
    const handlePencilClick = () => {
        fileInputRef.current.click(); // Trigger file input click
    };

    // Handle cropping image
    const handleCrop = () => {
        const cropper = cropperRef.current?.cropper;
        if (cropper) {
            const canvas = cropper.getCroppedCanvas(); // Get the cropped image as a canvas
            canvas.toBlob((blob) => {
                const croppedFile = new File([blob], 'cropped_image.png', { type: 'image/png' });
                const croppedbase64 = canvas.toDataURL();
                setProfileImage(croppedbase64); // Update the profile image with cropped file
                setImagePreview(canvas.toDataURL()); // Set the cropped image as the preview
                setOpenCropModal(false); // Close the crop modal
            });
        }
    };

    const handleSubmitEditProfile = async () => {
        let data = {
            first_name: editProfile.first_name,
            last_name: editProfile.last_name,
            phone: editProfile.phone,
            image : profileImage
        }
        const response = await fetch(`${BASE_URL}/api/auth/update_user_info`, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            console.log("Profile updated successfully");
            const data = await response.json();
            setProfile(data.user); // Update profile state
            setOpenEditProfileDialog(false);
        } else {
            console.error("Failed to update profile");
        }
    };
 // New function to handle password change
 const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prevState => ({
        ...prevState,
        [name]: value
    }));
};

const handleSubmitPasswordChange = async () => {
    let data = {
        current_password: passwords.current_password,
        new_password: passwords.new_password
    };
    const response = await fetch(`${BASE_URL}/api/auth/change_password`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data),
    });

    if (response.ok) {
        console.log("Password changed successfully");
        setOpenChangePasswordDialog(false);
    } else {
        console.error("Failed to change password");
    }
};
    return (
        <PageLayout>
            <div>
                {/* Navbar */}
                <Menu style={{ backgroundColor: '#3a93ee' }} inverted>
                    <Container>
                        <Menu.Item header>
                            <Icon name='university' size='large' />
                            Admissions
                        </Menu.Item>
                        <Menu.Menu position='right'>
                            <Menu.Item>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<Icon name='sign-out' />}
                                    style={{ backgroundColor: 'white', color: '#3a93ee' }}
                                    onClick={() => navigate(`/student-login/${organization_id}`)}
                                >
                                    Logout
                                </Button>
                            </Menu.Item>
                        </Menu.Menu>
                    </Container>
                </Menu>

                {/* Content */}
                <Container style={{ marginTop: '2em' }}>
                    <h2 style={{ fontFamily: 'Helvetica, Arial, sans-serif', marginBottom: '1em' }}>
                        👋 Hi, {user.name}!
                    </h2>
                    <h5 style={{ fontFamily: 'Helvetica, Arial, sans-serif', marginBottom: '1em' }}>
                        Welcome to your dashboard!
                    </h5>
                    <div style={{ borderBottom: "1px solid #ccc", marginBottom: "1em" }}></div>

                    {/* Cards */}
                    <Grid stackable columns={4}>
                        <Grid.Column>
                            <Card
                                style={{
                                    backgroundColor: 'white',
                                    color: '#3a93ee',
                                    borderRadius: '10px',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                    fontFamily: 'Helvetica, Arial, sans-serif'
                                }}
                                onClick={() => navigate(`/student-dashboard-applications/${organization_id}`)}
                            >
                                <Card.Content textAlign="center">
                                    <Icon name='file alternate outline' size='huge' style={{ color: '#3a93ee' }} />
                                    <Card.Header style={{ marginTop: '1em', fontSize: '1.2em' }}>My Applications</Card.Header>
                                </Card.Content>
                            </Card>
                        </Grid.Column>
                        <Grid.Column>
                            <Card
                                style={{
                                    backgroundColor: 'white',
                                    color: '#3a93ee',
                                    borderRadius: '10px',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                    fontFamily: 'Helvetica, Arial, sans-serif'
                                }}
                                onClick={() => navigate(`/student-dashboard-degrees/${organization_id}`)}
                            >
                                <Card.Content textAlign="center">
                                    <Icon name='book' size='huge' style={{ color: '#3a93ee' }} />
                                    <Card.Header style={{ marginTop: '1em', fontSize: '1.2em' }}>Programs</Card.Header>
                                </Card.Content>
                            </Card>
                        </Grid.Column>
                        <Grid.Column>
                            <Card
                                style={{
                                    backgroundColor: 'white',
                                    color: '#3a93ee',
                                    borderRadius: '10px',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                    fontFamily: 'Helvetica, Arial, sans-serif'
                                }}
                                onClick={handleOpenProfileDialog}
                            >
                                <Card.Content textAlign="center">
                                    <Icon name='user' size='huge' style={{ color: '#3a93ee' }} />
                                    <Card.Header style={{ marginTop: '1em', fontSize: '1.2em' }}>My Profile</Card.Header>
                                </Card.Content>
                            </Card>
                        </Grid.Column>

                        {/* New Edit Profile Card */}
                        <Grid.Column>
                            <Card
                                style={{
                                    backgroundColor: 'white',
                                    color: '#3a93ee',
                                    borderRadius: '10px',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                    fontFamily: 'Helvetica, Arial, sans-serif'
                                }}
                                onClick={handleOpenEditProfileDialog}
                            >
                                <Card.Content textAlign="center">
                                    <Icon name='edit' size='huge' style={{ color: '#3a93ee' }} />
                                    <Card.Header style={{ marginTop: '1em', fontSize: '1.2em' }}>Edit Profile</Card.Header>
                                </Card.Content>
                            </Card>
                        </Grid.Column>
                        <Grid.Column>
                            <Card
                                style={{
                                    backgroundColor: 'white',
                                    color: '#3a93ee',
                                    borderRadius: '10px',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                                    fontFamily: 'Helvetica, Arial, sans-serif'
                                }}
                                onClick={() => setOpenChangePasswordDialog(true)} // Open change password dialog on click
                            >
                                <Card.Content textAlign="center">
                                    <Icon name='lock' size='huge' style={{ color: '#3a93ee' }} />
                                    <Card.Header style={{ marginTop: '1em', fontSize: '1.2em' }}>Change Password</Card.Header>
                                </Card.Content>
                            </Card>
                        </Grid.Column>
                    </Grid>

                    {/* Profile Dialog */}
                    <Dialog open={openProfileDialog} onClose={handleCloseProfileDialog} fullWidth>
                        <DialogTitle>Profile</DialogTitle>
                        <DialogContent>
                            <div className='row'>
                                <div className='col-md-8 mt-3'>
                                    <Typography variant="h5" style={{ marginTop: '1em' }}>
                                        Name: {profile.first_name} {profile.last_name}
                                    </Typography>
                                    <Typography variant="h5">Email: {profile.email}</Typography>
                                    <Typography variant="h5">Phone: {profile.phone}</Typography>
                                    <Typography variant="h5">Applicant of {profile.organization_name}</Typography>
                                </div>
                                <div className='col-md-4'>
                                    <Avatar style={{ width: '150px', height: '150px', border: '1px solid #ccc' }}>
                                        <img src={profile.profile_image_url || '/avatar.png'} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </Avatar>
                                </div>
                            </div>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleCloseProfileDialog}>Close</Button>
                        </DialogActions>
                    </Dialog>

                    {/* Edit Profile Dialog */}
                    <Dialog open={openEditProfileDialog} onClose={handleCloseEditProfileDialog} fullWidth>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogContent>
                            <div className='row'>
                                <div className='col-md-8 mt-3'>
                                    <TextField
                                        name="first_name"
                                        label="First Name"
                                        value={editProfile.first_name}
                                        onChange={handleInputChange}
                                        fullWidth
                                        margin="normal"
                                    />
                                    <TextField
                                        name="last_name"
                                        label="Last Name"
                                        value={editProfile.last_name}
                                        onChange={handleInputChange}
                                        fullWidth
                                        margin="normal"
                                    />
                                    <TextField
                                        name="phone"
                                        label="Phone"
                                        value={editProfile.phone}
                                        onChange={handleInputChange}
                                        fullWidth
                                        margin="normal"
                                    />
                                </div>
                                <div className='col-md-4'>
                                    <div style={{ position: 'relative', display: 'inline-block' }}>
                                        <Avatar style={{ width: '150px', height: '150px', border: '1px solid #ccc' }}>
                                            <img src={imagePreview || '/avatar.png'} alt="Profile Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </Avatar>
                                        {/* Pencil Icon */}
                                        <IconButton
                                            style={{
                                                position: 'absolute',
                                                bottom: '0',
                                                right: '0',
                                                backgroundColor: 'white',
                                                border: '1px solid #ccc',
                                                padding: '5px'
                                            }}
                                            onClick={handlePencilClick}
                                        >
                                            <EditIcon />
                                        </IconButton>
                                        {/* Hidden File Input */}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            ref={fileInputRef}
                                            style={{ display: 'none' }}
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleCloseEditProfileDialog}>Cancel</Button>
                            <Button onClick={handleSubmitEditProfile}>Save</Button>
                        </DialogActions>
                    </Dialog>

                    {/* Crop Image Modal */}
                    <Dialog open={openCropModal} onClose={() => setOpenCropModal(false)} fullWidth>
                        <DialogTitle>Crop Image</DialogTitle>
                        <DialogContent>
                            {imagePreview && (
                                <Cropper
                                    src={imagePreview}
                                    style={{ height: 400, width: '100%' }}
                                    // Cropper.js options
                                    aspectRatio={1}
                                    guides={false}
                                    ref={cropperRef}
                                />
                            )}
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={() => setOpenCropModal(false)}>Cancel</Button>
                            <Button onClick={handleCrop}>Crop</Button>
                        </DialogActions>
                    </Dialog>
                    <Dialog open={openChangePasswordDialog} onClose={() => setOpenChangePasswordDialog(false)} fullWidth>
                        <DialogTitle>Change Password</DialogTitle>
                        <DialogContent>
                            <TextField
                                name="current_password"
                                label="Current Password"
                                type="password"
                                value={passwords.current_password}
                                onChange={handlePasswordChange}
                                fullWidth
                                margin="normal"
                            />
                            <TextField
                                name="new_password"
                                label="New Password"
                                type="password"
                                value={passwords.new_password}
                                onChange={handlePasswordChange}
                                fullWidth
                                margin="normal"
                            />
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={() => setOpenChangePasswordDialog(false)} color="primary">
                                Cancel
                            </Button>
                            <Button onClick={handleSubmitPasswordChange} color="primary">
                                Change Password
                            </Button>
                        </DialogActions>
                    </Dialog>
                </Container>
            </div>
        </PageLayout>
    );
}

export default StudentDashboardV2;
