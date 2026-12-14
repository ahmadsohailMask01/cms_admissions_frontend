import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Autocomplete,
  Box,
  Typography,
  Chip,
  IconButton,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
  Grid,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/Download';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import VerifiedIcon from '@mui/icons-material/Verified';
import RefreshIcon from '@mui/icons-material/Refresh';
import {
  fetchMyTickets,
  suggestMyTickets,
  fetchMyTicket,
  downloadAttachment,
} from './supportApiClient';

const STATUS_COLORS = {
  Pending: { bg: '#FEF3C7', color: '#92400E', border: '#FCD34D' },
  'In Progress': { bg: '#DBEAFE', color: '#1E40AF', border: '#93C5FD' },
  Completed: { bg: '#D1FAE5', color: '#065F46', border: '#6EE7B7' },
  Duplicate: { bg: '#F3F4F6', color: '#4B5563', border: '#D1D5DB' },
};

function StatusChip({ status }) {
  const style = STATUS_COLORS[status] || STATUS_COLORS.Pending;
  return (
    <Chip
      label={status || 'Pending'}
      size="small"
      sx={{
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        fontWeight: 'bold',
        fontSize: '0.75rem',
      }}
    />
  );
}

StatusChip.propTypes = {
  status: PropTypes.string,
};

export default function MyTicketsModal({ open, onClose, fetchError }) {
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedTicketNumber, setSelectedTicketNumber] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [suggestLoading, setSuggestLoading] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const params = {
        page,
        limit,
      };
      if (statusFilter !== 'ALL') {
        params.status = statusFilter;
      }
      if (selectedTicketNumber) {
        params.ticketNumber = selectedTicketNumber;
      }

      const res = await fetchMyTickets(params);
      const list = res?.data || [];
      setTickets(Array.isArray(list) ? list : []);
      if (res?.pagination) {
        setTotalPages(res.pagination.totalPages || 1);
        setTotalCount(res.pagination.total || 0);
      }
    } catch (err) {
      console.error('Error fetching tickets:', err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Failed to load your tickets.';
      setErrorMsg(msg);
      if (typeof fetchError === 'function') fetchError(msg);
    } finally {
      setLoading(false);
    }
  }, [page, limit, statusFilter, selectedTicketNumber, fetchError]);

  useEffect(() => {
    if (open) {
      loadTickets();
    } else {
      // Reset state on close
      setView('list');
      setSelectedTicket(null);
      setSelectedTicketNumber('');
      setPage(1);
    }
  }, [open, loadTickets]);

  const handleSearchChange = async (query) => {
    const q = (query || '').trim();
    if (!q) {
      setSuggestions([]);
      return;
    }
    setSuggestLoading(true);
    try {
      const res = await suggestMyTickets({ q, limit: 8 });
      const items = res?.data || [];
      setSuggestions(Array.isArray(items) ? items : []);
    } catch (err) {
      console.error('Error autocomplete suggestions:', err);
    } finally {
      setSuggestLoading(false);
    }
  };

  const handleOpenDetail = async (ticket) => {
    setView('detail');
    setDetailLoading(true);
    setErrorMsg('');
    try {
      const res = await fetchMyTicket(ticket.id);
      setSelectedTicket(res?.data || ticket);
    } catch (err) {
      console.error('Error fetching ticket detail:', err);
      // Fall back to the item passed from list
      setSelectedTicket(ticket);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleDownload = async (attachment) => {
    if (!selectedTicket?.id || !attachment?.id) return;
    setDownloadingId(attachment.id);
    try {
      const filename =
        attachment.originalFilename ||
        attachment.filename ||
        `attachment-${attachment.id}`;
      await downloadAttachment(selectedTicket.id, attachment.id, filename);
    } catch (err) {
      console.error('Error downloading attachment:', err);
      alert('Unable to download attachment. Please try again.');
    } finally {
      setDownloadingId(null);
    }
  };

  const issueAttachments =
    selectedTicket?.attachments?.filter(
      (a) =>
        a.category === 'issue_screenshot' ||
        a.category === 'user_attachment' ||
        !a.category
    ) || [];

  const resolutionAttachments =
    selectedTicket?.attachments?.filter(
      (a) => a.category === 'resolution_proof'
    ) || [];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      data-support-overlay="true"
      PaperProps={{
        sx: {
          borderRadius: '12px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          minHeight: '600px',
        },
      }}
    >
      {/* Header */}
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
        <Box display="flex" alignItems="center" gap={1.5}>
          {view === 'detail' && (
            <IconButton
              size="small"
              onClick={() => {
                setView('list');
                setSelectedTicket(null);
              }}
              sx={{ color: '#ffffff', mr: 1 }}
            >
              <ArrowBackIcon />
            </IconButton>
          )}
          <Typography variant="h6" fontWeight="bold" color="#ffffff" component="div">
            {view === 'list' ? 'My Support Tickets' : `Ticket ${selectedTicket?.ticketNumber || ''}`}
          </Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          {view === 'list' && (
            <IconButton
              size="small"
              onClick={loadTickets}
              disabled={loading}
              sx={{ color: '#ffffff' }}
              title="Refresh"
            >
              <RefreshIcon />
            </IconButton>
          )}
          <IconButton size="small" onClick={onClose} sx={{ color: '#ffffff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {errorMsg && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErrorMsg('')}>
            {errorMsg}
          </Alert>
        )}

        {view === 'list' ? (
          <>
            {/* Search and Filter Controls */}
            <Box
              display="flex"
              flexDirection={{ xs: 'column', md: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', md: 'center' }}
              gap={2}
              mb={3}
            >
              {/* Autocomplete Search by Ticket Number only */}
              <Box sx={{ width: { xs: '100%', md: 380 } }}>
                <Autocomplete
                  freeSolo
                  size="small"
                  options={suggestions}
                  getOptionLabel={(option) =>
                    typeof option === 'string'
                      ? option
                      : option?.ticketNumber || ''
                  }
                  loading={suggestLoading}
                  onInputChange={(_, value) => handleSearchChange(value)}
                  onChange={(_, value) => {
                    const tNum =
                      typeof value === 'string'
                        ? value
                        : value?.ticketNumber || '';
                    setSelectedTicketNumber(tNum);
                    setPage(1);
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Search ticket number (e.g. SUP-2026-000012)"
                      helperText="Autocomplete by ticket number only"
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <SearchIcon
                            fontSize="small"
                            sx={{ color: 'action.active', mr: 1 }}
                          />
                        ),
                        endAdornment: (
                          <>
                            {suggestLoading ? (
                              <CircularProgress color="inherit" size={18} />
                            ) : null}
                            {params.InputProps.endAdornment}
                          </>
                        ),
                      }}
                    />
                  )}
                  renderOption={(props, option) => (
                    <li {...props} key={option.id || option.ticketNumber}>
                      <Box display="flex" flexDirection="column" width="100%">
                        <Box display="flex" justifyContent="space-between">
                          <Typography variant="body2" fontWeight="bold">
                            {option.ticketNumber}
                          </Typography>
                          <StatusChip status={option.status} />
                        </Box>
                        {option.issueSummary && (
                          <Typography variant="caption" color="text.secondary" noWrap>
                            {option.issueSummary}
                          </Typography>
                        )}
                      </Box>
                    </li>
                  )}
                />
              </Box>

              {/* Status Filter Tabs */}
              <Tabs
                value={statusFilter}
                onChange={(_, val) => {
                  setStatusFilter(val);
                  setPage(1);
                }}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  minHeight: 38,
                  '& .MuiTab-root': {
                    minHeight: 38,
                    py: 0.5,
                    fontSize: '0.85rem',
                    textTransform: 'none',
                    fontWeight: 600,
                  },
                }}
              >
                <Tab label="All" value="ALL" />
                <Tab label="Pending" value="Pending" />
                <Tab label="In Progress" value="In Progress" />
                <Tab label="Completed" value="Completed" />
                <Tab label="Duplicate" value="Duplicate" />
              </Tabs>
            </Box>

            {/* Tickets Table */}
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" minHeight="260px">
                <CircularProgress />
              </Box>
            ) : tickets.length === 0 ? (
              <Box
                textAlign="center"
                py={8}
                px={2}
                sx={{ backgroundColor: '#F8FAFC', borderRadius: '8px' }}
              >
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No support tickets found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {selectedTicketNumber || statusFilter !== 'ALL'
                    ? 'Try adjusting your filters or search query.'
                    : 'You have not submitted any support tickets yet.'}
                </Typography>
              </Box>
            ) : (
              <>
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E2E8F0', borderRadius: '8px' }}>
                  <Table size="medium">
                    <TableHead sx={{ backgroundColor: '#F1F5F9' }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold' }}>Ticket #</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Module / Submodule</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Issue Summary</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Created Date</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {tickets.map((ticket) => (
                        <TableRow
                          key={ticket.id || ticket.ticketNumber}
                          hover
                          sx={{ cursor: 'pointer' }}
                          onClick={() => handleOpenDetail(ticket)}
                        >
                          <TableCell>
                            <Typography
                              variant="body2"
                              fontWeight="bold"
                              sx={{
                                color: '#1A73E8',
                                fontFamily: 'monospace',
                              }}
                            >
                              {ticket.ticketNumber || `SUP-${ticket.id}`}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" flexDirection="column">
                              <Typography variant="body2" fontWeight="500">
                                {ticket.sourceModule || 'Admission System'}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {ticket.sourceSubmodule || 'General / Other'}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ maxWidth: 300 }}>
                            <Typography variant="body2" noWrap>
                              {ticket.issueSummary || ticket.description || 'No description'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <StatusChip status={ticket.status} />
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption" color="text.secondary">
                              {ticket.createdAt
                                ? new Date(ticket.createdAt).toLocaleDateString()
                                : '—'}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenDetail(ticket);
                              }}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Box display="flex" justifyContent="space-between" alignItems="center" mt={3}>
                    <Typography variant="caption" color="text.secondary">
                      Showing {tickets.length} of {totalCount} tickets
                    </Typography>
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={(_, p) => setPage(p)}
                      color="primary"
                      size="medium"
                    />
                  </Box>
                )}
              </>
            )}
          </>
        ) : (
          /* Detail View */
          detailLoading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
              <CircularProgress />
            </Box>
          ) : selectedTicket ? (
            <Box display="flex" flexDirection="column" gap={2.5}>
              {/* Header Card */}
              <Card variant="outlined" sx={{ borderRadius: '8px' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1} mb={2}>
                    <Box display="flex" alignItems="center" gap={1.5}>
                      <Typography variant="h5" fontWeight="bold" sx={{ fontFamily: 'monospace', color: '#1A73E8' }}>
                        {selectedTicket.ticketNumber}
                      </Typography>
                      <StatusChip status={selectedTicket.status} />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      Submitted: {selectedTicket.createdAt ? new Date(selectedTicket.createdAt).toLocaleString() : '—'}
                    </Typography>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        REPORTER
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        {selectedTicket.submittedName || selectedTicket.name || '—'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedTicket.submittedDesignation || selectedTicket.designation || '—'}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        LOCATION / UNIT
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        {selectedTicket.submittedLocationUnit || selectedTicket.locationUnit || '—'}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        MODULE CONTEXT
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        {selectedTicket.sourceModule} &bull; {selectedTicket.sourceSubmodule}
                      </Typography>
                      {selectedTicket.sourcePath && (
                        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                          {selectedTicket.sourcePath}
                        </Typography>
                      )}
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Description */}
              <Card variant="outlined" sx={{ borderRadius: '8px' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom color="text.secondary">
                    ISSUE DESCRIPTION
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, color: '#1E293B' }}
                  >
                    {selectedTicket.description || 'No description provided.'}
                  </Typography>
                </CardContent>
              </Card>

              {/* Reporter Attachments */}
              <Card variant="outlined" sx={{ borderRadius: '8px' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom color="text.secondary">
                    ISSUE SCREENSHOTS &amp; SUPPORTING FILES
                  </Typography>
                  {issueAttachments.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                      No files attached.
                    </Typography>
                  ) : (
                    <Grid container spacing={2} mt={0.5}>
                      {issueAttachments.map((att) => {
                        const isScreen = att.category === 'issue_screenshot';
                        const label = isScreen ? 'Issue screenshot' : 'Supporting file';
                        return (
                          <Grid item xs={12} sm={6} key={att.id}>
                            <Box
                              sx={{
                                border: '1px solid #E2E8F0',
                                borderRadius: '8px',
                                p: 1.5,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                backgroundColor: isScreen ? '#F0F9FF' : '#F8FAFC',
                              }}
                            >
                              <Box display="flex" alignItems="center" gap={1.5} overflow="hidden">
                                {isScreen ? (
                                  <CameraAltIcon color="primary" fontSize="small" />
                                ) : (
                                  <AttachFileIcon color="action" fontSize="small" />
                                )}
                                <Box overflow="hidden">
                                  <Typography variant="body2" fontWeight="500" noWrap>
                                    {att.originalFilename || att.filename || `File #${att.id}`}
                                  </Typography>
                                  <Chip
                                    label={label}
                                    size="small"
                                    sx={{ height: 18, fontSize: '0.65rem' }}
                                  />
                                </Box>
                              </Box>
                              <Button
                                size="small"
                                startIcon={
                                  downloadingId === att.id ? (
                                    <CircularProgress size={14} />
                                  ) : (
                                    <DownloadIcon fontSize="small" />
                                  )
                                }
                                onClick={() => handleDownload(att)}
                                disabled={downloadingId === att.id}
                              >
                                Download
                              </Button>
                            </Box>
                          </Grid>
                        );
                      })}
                    </Grid>
                  )}
                </CardContent>
              </Card>

              {/* Resolution Proof Section */}
              {resolutionAttachments.length > 0 && (
                <Card variant="outlined" sx={{ borderRadius: '8px', borderColor: '#86EFAC' }}>
                  <CardContent sx={{ p: 2.5, backgroundColor: '#F0FDF4' }}>
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <VerifiedIcon color="success" fontSize="small" />
                      <Typography variant="subtitle2" fontWeight="bold" color="#166534">
                        RESOLUTION PROOF
                      </Typography>
                    </Box>
                    <Grid container spacing={2} mt={0.5}>
                      {resolutionAttachments.map((att) => (
                        <Grid item xs={12} sm={6} key={att.id}>
                          <Box
                            sx={{
                              border: '1px solid #BBF7D0',
                              borderRadius: '8px',
                              p: 1.5,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              backgroundColor: '#FFFFFF',
                            }}
                          >
                            <Box display="flex" alignItems="center" gap={1.5} overflow="hidden">
                              <VerifiedIcon color="success" fontSize="small" />
                              <Box overflow="hidden">
                                <Typography variant="body2" fontWeight="500" noWrap>
                                  {att.originalFilename || att.filename || `Proof #${att.id}`}
                                </Typography>
                                <Chip
                                  label="Resolution proof"
                                  size="small"
                                  color="success"
                                  variant="outlined"
                                  sx={{ height: 18, fontSize: '0.65rem' }}
                                />
                              </Box>
                            </Box>
                            <Button
                              size="small"
                              color="success"
                              startIcon={
                                downloadingId === att.id ? (
                                  <CircularProgress size={14} />
                                ) : (
                                  <DownloadIcon fontSize="small" />
                                )
                              }
                              onClick={() => handleDownload(att)}
                              disabled={downloadingId === att.id}
                            >
                              Download
                            </Button>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </CardContent>
                </Card>
              )}

              {/* Comments / Timeline if any */}
              {Array.isArray(selectedTicket.comments) && selectedTicket.comments.length > 0 && (
                <Card variant="outlined" sx={{ borderRadius: '8px' }}>
                  <CardContent sx={{ p: 2.5 }}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom color="text.secondary">
                      ACTIVITY &amp; COMMENTS
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={1.5} mt={1}>
                      {selectedTicket.comments.map((c, i) => (
                        <Box
                          key={c.id || i}
                          sx={{
                            p: 1.5,
                            borderRadius: '6px',
                            backgroundColor: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                          }}
                        >
                          <Box display="flex" justifyContent="space-between" mb={0.5}>
                            <Typography variant="body2" fontWeight="bold">
                              {c.authorName || c.user?.name || 'Support Staff'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {c.createdAt ? new Date(c.createdAt).toLocaleString() : ''}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.primary">
                            {c.comment || c.content}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              )}
            </Box>
          ) : null
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
        {view === 'detail' && (
          <Button
            onClick={() => {
              setView('list');
              setSelectedTicket(null);
            }}
            variant="outlined"
            color="inherit"
          >
            Back to List
          </Button>
        )}
        <Button onClick={onClose} variant="contained" color="primary" sx={{ color: '#fff' }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

MyTicketsModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  fetchError: PropTypes.func,
};
