import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  IconButton,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';
import ContactSupportOutlinedIcon from '@mui/icons-material/ContactSupportOutlined';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import { captureApplicationScreenshot } from './screenshotService';
import SupportTicketModal from './SupportTicketModal';
import MyTicketsModal from './MyTicketsModal';

export default function SupportButton({
  sourceApplication = 'lms',
  variant = 'icon',
  showMessage,
  fetchError,
  sx = {},
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [capturing, setCapturing] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [myTicketsOpen, setMyTicketsOpen] = useState(false);
  const [capturedScreenshot, setCapturedScreenshot] = useState(null);
  const [frozenPath, setFrozenPath] = useState('/');

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleScreenshotFlow = async () => {
    const currentPath = window.location.pathname;
    setFrozenPath(currentPath);
    handleCloseMenu();
    setCapturing(true);

    try {
      // Allow dropdown menu to close cleanly before screen capture
      await new Promise((resolve) => setTimeout(resolve, 180));
      const screenshotFile = await captureApplicationScreenshot();
      setCapturedScreenshot(screenshotFile);
      setCreateModalOpen(true);
    } catch (err) {
      console.error('Screenshot capture failed:', err);
      const errMsg = 'Failed to take screenshot automatically. You may still attach files manually.';
      if (typeof fetchError === 'function') {
        fetchError(errMsg);
      } else if (window?.toast?.error) {
        window.toast.error(errMsg);
      }
      setCapturedScreenshot(null);
      setCreateModalOpen(true);
    } finally {
      setCapturing(false);
    }
  };

  const handleContactSupport = () => {
    const currentPath = window.location.pathname;
    setFrozenPath(currentPath);
    setCapturedScreenshot(null);
    handleCloseMenu();
    setCreateModalOpen(true);
  };

  const handleOpenMyTickets = () => {
    handleCloseMenu();
    setMyTicketsOpen(true);
  };

  return (
    <>
      {variant === 'button' ? (
        <Button
          variant="outlined"
          color="inherit"
          size="small"
          startIcon={
            capturing ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <SupportAgentIcon />
            )
          }
          onClick={handleOpenMenu}
          disabled={capturing}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '8px',
            ...sx,
          }}
        >
          {capturing ? 'Capturing...' : 'Support'}
        </Button>
      ) : (
        <Tooltip title="Support Helpdesk">
          <IconButton
            size="small"
            color="inherit"
            onClick={handleOpenMenu}
            disabled={capturing}
            sx={{
              ...sx,
            }}
          >
            {capturing ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <SupportAgentIcon sx={{ width: '23px', height: '23px', fontSize: '23px' }} />
            )}
          </IconButton>
        </Tooltip>
      )}

      {/* Dropdown Menu (Strict 3 items in exact order) */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        data-support-overlay="true"
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          'data-support-overlay': 'true',
          sx: {
            mt: 1,
            minWidth: 190,
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
          },
        }}
      >
        {/* 1. Screenshot */}
        <MenuItem onClick={handleScreenshotFlow}>
          <ListItemIcon>
            <CameraAltOutlinedIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <ListItemText primary="Screenshot" primaryTypographyProps={{ fontSize: '0.875rem' }} />
        </MenuItem>

        {/* 2. Contact Support */}
        <MenuItem onClick={handleContactSupport}>
          <ListItemIcon>
            <ContactSupportOutlinedIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <ListItemText primary="Contact Support" primaryTypographyProps={{ fontSize: '0.875rem' }} />
        </MenuItem>

        {/* 3. My Tickets */}
        <MenuItem onClick={handleOpenMyTickets}>
          <ListItemIcon>
            <ConfirmationNumberOutlinedIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <ListItemText primary="My Tickets" primaryTypographyProps={{ fontSize: '0.875rem' }} />
        </MenuItem>
      </Menu>

      {/* Create Ticket Modal */}
      {createModalOpen && (
        <SupportTicketModal
          open={createModalOpen}
          onClose={() => {
            setCreateModalOpen(false);
            setCapturedScreenshot(null);
          }}
          initialScreenshot={capturedScreenshot}
          currentPath={frozenPath}
          sourceApplication={sourceApplication}
          showMessage={showMessage}
          fetchError={fetchError}
          onTicketCreated={() => {
            // Can optionally trigger any parent notification
          }}
        />
      )}

      {/* My Tickets Modal */}
      {myTicketsOpen && (
        <MyTicketsModal
          open={myTicketsOpen}
          onClose={() => setMyTicketsOpen(false)}
          fetchError={fetchError}
        />
      )}
    </>
  );
}

SupportButton.propTypes = {
  sourceApplication: PropTypes.string,
  variant: PropTypes.oneOf(['icon', 'button']),
  showMessage: PropTypes.func,
  fetchError: PropTypes.func,
  sx: PropTypes.object,
};
