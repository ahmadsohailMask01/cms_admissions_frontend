import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  Chip,
  IconButton,
  Alert,
  CircularProgress,
  Grid,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { createSupportTicket } from './supportApiClient';
import { resolveModuleContext } from './moduleContext';

export default function SupportTicketModal({
  open,
  onClose,
  initialScreenshot = null,
  currentPath = '/',
  sourceApplication = 'lms',
  onTicketCreated,
  showMessage,
  fetchError,
}) {
  const [moduleContext, setModuleContext] = useState(() =>
    resolveModuleContext(sourceApplication, currentPath)
  );
  const [selectedSubmoduleId, setSelectedSubmoduleId] = useState('');
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [locationUnit, setLocationUnit] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  // Populate user defaults from session storage when opening
  useEffect(() => {
    if (open) {
      const resolved = resolveModuleContext(sourceApplication, currentPath);
      setModuleContext(resolved);
      setSelectedSubmoduleId(resolved.submoduleId || 'general');
      setErrorMessage('');
      setValidationErrors({});

      try {
        const storedUser =
          sessionStorage.getItem('user') || localStorage.getItem('user');
        if (storedUser) {
          const userObj = JSON.parse(storedUser);
          setName((prev) => prev || userObj.name || userObj.full_name || userObj.username || '');
          setDesignation(
            (prev) =>
              prev ||
              userObj.designation ||
              userObj.role_name ||
              userObj.role ||
              ''
          );
          setLocationUnit(
            (prev) =>
              prev ||
              userObj.campus_name ||
              userObj.campus ||
              userObj.location ||
              userObj.unit ||
              userObj.department_name ||
              'PCSIR'
          );
        }
      } catch (e) {
        // Fallback gracefully
      }

      if (initialScreenshot) {
        setFiles([initialScreenshot]);
      } else {
        setFiles([]);
      }
    }
  }, [open, currentPath, sourceApplication, initialScreenshot]);

  const handleSubmoduleChange = (e) => {
    setSelectedSubmoduleId(e.target.value);
    if (validationErrors.submodule) {
      setValidationErrors((prev) => ({ ...prev, submodule: null }));
    }
  };

  const handleFileUpload = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (!selectedFiles.length) return;

    if (files.length + selectedFiles.length > 10) {
      setErrorMessage('Maximum 10 attachments allowed.');
      return;
    }

    const newFiles = selectedFiles.map((f) => {
      f.previewUrl = URL.createObjectURL(f);
      return f;
    });

    setFiles((prev) => [...prev, ...newFiles]);
    setErrorMessage('');
    if (validationErrors.files) {
      setValidationErrors((prev) => ({ ...prev, files: null }));
    }
    // Clear input
    e.target.value = '';
  };

  const handleRemoveFile = (indexToRemove) => {
    setFiles((prev) => {
      const updated = prev.filter((_, idx) => idx !== indexToRemove);
      return updated;
    });
  };

  const validate = () => {
    const errors = {};
    if (!name.trim()) errors.name = 'Name is required.';
    if (!designation.trim()) errors.designation = 'Designation is required.';
    if (!locationUnit.trim()) errors.locationUnit = 'Location / Unit is required.';
    if (!description.trim()) errors.description = 'Issue description is required.';
    if (!selectedSubmoduleId) errors.submodule = 'Please select a submodule.';
    if (!files.length) {
      errors.files = 'At least one attachment (screenshot or document) is required.';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setErrorMessage('');

    const activeSubmodule =
      moduleContext.submodules.find((s) => s.id === selectedSubmoduleId) || {
        id: selectedSubmoduleId,
        label: selectedSubmoduleId,
      };

    const payload = {
      name: name.trim(),
      designation: designation.trim(),
      locationUnit: locationUnit.trim(),
      description: description.trim(),
      sourceApplication: moduleContext.applicationId || 'lms',
      sourceModule: moduleContext.moduleLabel || 'LMS',
      sourceSubmodule: activeSubmodule.label || 'Admissions',
      sourcePath: moduleContext.sourcePath || currentPath,
    };

    try {
      const result = await createSupportTicket(payload, files);
      const ticketNumber = result?.data?.ticketNumber || 'Ticket';
      const msg = `Support ticket created successfully (${ticketNumber})`;

      if (typeof showMessage === 'function') {
        showMessage(msg);
      } else if (window?.toast?.success) {
        window.toast.success(msg);
      }

      if (typeof onTicketCreated === 'function') {
        onTicketCreated(result?.data);
      }

      // Reset fields
      setDescription('');
      setFiles([]);
      onClose();
    } catch (err) {
      console.error('Ticket creation error:', err);
      const serverMsg =
        err?.response?.data?.message ||
        err?.message ||
        'Failed to create support ticket. Please verify connection and try again.';
      setErrorMessage(serverMsg);

      if (typeof fetchError === 'function') {
        fetchError(serverMsg);
      } else if (window?.toast?.error) {
        window.toast.error(serverMsg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const selectedSubmoduleObj =
    moduleContext.submodules.find((s) => s.id === selectedSubmoduleId) || null;

  return (
    <Dialog
      open={open}
      onClose={submitting ? undefined : onClose}
      maxWidth="md"
      fullWidth
      data-support-overlay="true"
      PaperProps={{
        sx: {
          borderRadius: '12px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        sx={{
          background: 'linear-gradient(135deg, #1A73E8 0%, #0D47A1 100%)',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          py: 2,
          px: 3,
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h6" fontWeight="bold" color="#ffffff" component="div">
            Submit Support Ticket
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          disabled={submitting}
          size="small"
          sx={{ color: '#ffffff' }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, mt: 1 }}>
        {/* Context Information Panel */}
        <Box
          sx={{
            background: '#F0F4F8',
            border: '1px solid #D0DBE5',
            borderRadius: '8px',
            p: 2,
            mb: 3,
          }}
        >
          <Typography variant="caption" fontWeight="bold" color="text.secondary" display="block" mb={1}>
            SYSTEM CONTEXT
          </Typography>
          <Box display="flex" flexWrap="wrap" alignItems="center" gap={1}>
            <Chip
              label={`Module: ${moduleContext.moduleLabel}`}
              size="small"
              color="primary"
              variant="filled"
              sx={{ fontWeight: '600' }}
            />
            {selectedSubmoduleObj && (
              <Chip
                label={`Submodule: ${selectedSubmoduleObj.label}`}
                size="small"
                color="info"
                variant="outlined"
                sx={{ fontWeight: '600' }}
              />
            )}
            <Chip
              label={`Path: ${moduleContext.sourcePath}`}
              size="small"
              variant="outlined"
              sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}
            />
            {moduleContext.detectedFromPath && (
              <Chip
                icon={<CheckCircleOutlineIcon style={{ fontSize: '1rem' }} />}
                label="Auto-detected from screen"
                size="small"
                color="success"
                variant="outlined"
              />
            )}
          </Box>
        </Box>

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErrorMessage('')}>
            {errorMessage}
          </Alert>
        )}

        <Grid container spacing={2}>
          {/* Submodule Selector */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small" error={Boolean(validationErrors.submodule)}>
              <InputLabel id="support-submodule-label">Submodule *</InputLabel>
              <Select
                labelId="support-submodule-label"
                value={selectedSubmoduleId}
                label="Submodule *"
                onChange={handleSubmoduleChange}
                disabled={submitting}
              >
                {moduleContext.submodules.map((sub) => (
                  <MenuItem key={sub.id} value={sub.id}>
                    {sub.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Location / Unit */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Location / Unit *"
              size="small"
              fullWidth
              value={locationUnit}
              onChange={(e) => {
                setLocationUnit(e.target.value);
                if (validationErrors.locationUnit) {
                  setValidationErrors((prev) => ({ ...prev, locationUnit: null }));
                }
              }}
              error={Boolean(validationErrors.locationUnit)}
              helperText={validationErrors.locationUnit || 'e.g. PSTC Lahore / Karachi / Head Office'}
              disabled={submitting}
            />
          </Grid>

          {/* Name */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Full Name *"
              size="small"
              fullWidth
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (validationErrors.name) {
                  setValidationErrors((prev) => ({ ...prev, name: null }));
                }
              }}
              error={Boolean(validationErrors.name)}
              helperText={validationErrors.name}
              disabled={submitting}
            />
          </Grid>

          {/* Designation */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Designation *"
              size="small"
              fullWidth
              value={designation}
              onChange={(e) => {
                setDesignation(e.target.value);
                if (validationErrors.designation) {
                  setValidationErrors((prev) => ({ ...prev, designation: null }));
                }
              }}
              error={Boolean(validationErrors.designation)}
              helperText={validationErrors.designation || 'e.g. Admission Incharge / Admin Officer'}
              disabled={submitting}
            />
          </Grid>

          {/* Issue Description */}
          <Grid item xs={12}>
            <TextField
              label="Issue Description *"
              multiline
              rows={4}
              fullWidth
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (validationErrors.description) {
                  setValidationErrors((prev) => ({ ...prev, description: null }));
                }
              }}
              error={Boolean(validationErrors.description)}
              helperText={
                validationErrors.description ||
                'Clearly describe what happened, expected behavior, and error messages.'
              }
              placeholder="Provide specific details about the problem you encountered..."
              disabled={submitting}
            />
          </Grid>

          {/* Attachments Section */}
          <Grid item xs={12}>
            <Divider sx={{ my: 1 }} />
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
              <Typography variant="subtitle2" fontWeight="bold">
                Attachments (Required &ge; 1) *
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {files.length} / 10 files (PNG, JPG, PDF, etc. up to 10MB)
              </Typography>
            </Box>

            {validationErrors.files && (
              <Alert severity="warning" sx={{ mb: 1.5, py: 0 }}>
                {validationErrors.files}
              </Alert>
            )}

            {/* Upload Area */}
            <Box
              sx={{
                border: '2px dashed #90CAF9',
                borderRadius: '8px',
                p: 2,
                textAlign: 'center',
                backgroundColor: '#F7FAFC',
                '&:hover': {
                  borderColor: '#1976D2',
                  backgroundColor: '#F0F7FF',
                },
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              component="label"
            >
              <input
                type="file"
                multiple
                hidden
                onChange={handleFileUpload}
                disabled={submitting || files.length >= 10}
              />
              <CloudUploadIcon sx={{ fontSize: 36, color: '#1976D2', mb: 0.5 }} />
              <Typography variant="body2" fontWeight="500">
                Click to attach supporting files or screenshots
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Upload error screenshots, PDF vouchers, or log files
              </Typography>
            </Box>

            {/* File Previews List */}
            {files.length > 0 && (
              <Box mt={2} display="flex" flexDirection="column" gap={1}>
                {files.map((file, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 1,
                      px: 2,
                      borderRadius: '6px',
                      border: '1px solid #E2E8F0',
                      backgroundColor: file.isScreenshot ? '#EBF8FF' : '#FFFFFF',
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1.5} overflow="hidden">
                      {file.isScreenshot ? (
                        <CameraAltIcon color="primary" fontSize="small" />
                      ) : (
                        <AttachFileIcon color="action" fontSize="small" />
                      )}
                      {file.previewUrl && (
                        <Box
                          component="img"
                          src={file.previewUrl}
                          alt="preview"
                          sx={{
                            width: 36,
                            height: 36,
                            objectFit: 'cover',
                            borderRadius: '4px',
                            border: '1px solid #CBD5E0',
                          }}
                        />
                      )}
                      <Box overflow="hidden">
                        <Typography
                          variant="body2"
                          fontWeight="500"
                          noWrap
                          sx={{ maxWidth: { xs: 200, sm: 350 } }}
                        >
                          {file.name || 'attachment'}
                        </Typography>
                        <Box display="flex" gap={1} alignItems="center">
                          {file.isScreenshot && (
                            <Chip
                              label="Auto Screenshot"
                              size="small"
                              color="primary"
                              sx={{ height: 18, fontSize: '0.65rem' }}
                            />
                          )}
                          {file.size && (
                            <Typography variant="caption" color="text.secondary">
                              {(file.size / 1024).toFixed(1)} KB
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </Box>

                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleRemoveFile(idx)}
                      disabled={submitting}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            )}
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
        <Button onClick={onClose} disabled={submitting} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          disabled={submitting}
          startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : null}
          sx={{
            color: '#fff',
            fontWeight: '600',
            px: 3,
            background: 'linear-gradient(135deg, #1A73E8 0%, #0D47A1 100%)',
          }}
        >
          {submitting ? 'Submitting...' : 'Submit Ticket'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

SupportTicketModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  initialScreenshot: PropTypes.any,
  currentPath: PropTypes.string,
  sourceApplication: PropTypes.string,
  onTicketCreated: PropTypes.func,
  showMessage: PropTypes.func,
  fetchError: PropTypes.func,
};
