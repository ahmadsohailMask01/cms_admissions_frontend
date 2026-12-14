import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

const ApplicationFormView = () => {
  const [formData, setFormData] = useState({
    program: '',
    priority: ['', '', '', '', ''],
    center: '',
    candidateName: '',
    fatherName: '',
    guardianName: '',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
    ageDay: '',
    ageMonth: '',
    ageYear: '',
    domicile: '',
    religion: '',
    nationality: '',
    bloodGroup: '',
    sscYearOfPassing: '',
    sscBoard: '',
    sscRollNo: '',
    sscMarksObtained: '',
    sscTotalMarks: '',
    sscGrade: '',
    sscPercentage: '',
    mathMarks: '',
    chemistryMarks: '',
    physicsMarks: '',
    englishMarks: '',
    hafizMarks: '',
    scienceTotalMarks: '',
    candidateMobile: '',
    candidateEmail: '',
    fatherMobile: '',
    homePhone: '',
    permanentAddress: '',
    temporaryAddress: '',
    fatherGuardianName: '',
    fatherOccupation: '',
    organizationName: '',
    fatherDesignation: '',
    annualIncome: '',
    guardianRelation: '',
  });

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handlePriorityChange = (index) => (event) => {
    const newPriority = [...formData.priority];
    newPriority[index] = event.target.value;
    setFormData({ ...formData, priority: newPriority });
  };

  const renderCharacterBoxes = (value, onChange, count = 20) => {
    return (
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
        {Array.from({ length: count }).map((_, index) => (
          <TextField
            key={index}
            value={value[index] || ''}
            onChange={(e) => {
              const newValue = value.split('');
              newValue[index] = e.target.value.toUpperCase().slice(0, 1);
              onChange({ target: { value: newValue.join('') } });
            }}
            inputProps={{
              maxLength: 1,
              style: {
                textAlign: 'center',
                textTransform: 'uppercase',
                padding: '8px 4px',
              },
            }}
            sx={{
              width: 40,
              '& .MuiOutlinedInput-root': {
                height: 40,
              },
            }}
          />
        ))}
      </Box>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 4, borderBottom: '2px solid #000', pb: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            APPLICATION FORM
          </Typography>
          <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
            PAKISTAN COUNCIL OF SCIENTIFIC & INDUSTRIAL RESEARCH(PCSIR)
          </Typography>
          <Typography variant="subtitle1" sx={{ fontStyle: 'italic' }}>
            Ministry of Science & Technology
          </Typography>
          <Typography variant="h6" sx={{ textDecoration: 'underline', mt: 2 }}>
            Admission in 03/04 Years Diploma of Associate Engineer.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Typography>Form No: _______________</Typography>
          </Box>
        </Box>

        {/* Program Selection */}
        <Box sx={{ mb: 4, border: '1px solid #000', p: 2 }}>
          <FormControl component="fieldset">
            <FormLabel component="legend" sx={{ fontWeight: 'bold', color: '#000' }}>
              Select Program (03 only for above)
            </FormLabel>
            <RadioGroup value={formData.program} onChange={handleChange('program')}>
              <FormControlLabel
                value="A"
                control={<Radio />}
                label="03 Years DAE in Mechanical Technology with Specialization in Precision Mechanical & Instrument Technology (PMIT) (Merit) (Karachi, Lahore, Peshawar, Quetta)"
              />
              <FormControlLabel
                value="B"
                control={<Radio />}
                label="04 Years DAE In Mechanical Technology with Specialization in Dies & Moulds (D&M) (Merit) (Karachi & Lahore)"
              />
              <FormControlLabel
                value="C"
                control={<Radio />}
                label="03 Years DAE in Instrumentation & Process Control Technology-(Merit) (Karachi Only)"
              />
              <FormControlLabel
                value="D"
                control={<Radio />}
                label="04 Years DAE In Mechanical Technology with Specialization in Dies & Moulds (D&M) (Self Finance)-Evening (Karachi & Lahore)"
              />
              <FormControlLabel
                value="E"
                control={<Radio />}
                label="03 Years DAE in Mechanical Technology with Specialization in Precision Mechanical & Instruments (PMIT) (Self Finance) (Lahore Only)"
              />
              <FormControlLabel
                value="F"
                control={<Radio />}
                label="03 Years DAE in Instrumentation & Process Control Technology-(Self Finance) Morning (Karachi Only)"
              />
              <FormControlLabel
                value="G"
                control={<Radio />}
                label="03 Years DAE in Mechanical Technology with specializing in Cast Metals & Foundry Technology (Merit) CM&FT Daska only)"
              />
            </RadioGroup>
          </FormControl>
        </Box>

        {/* Priority Selection */}
        <Box sx={{ mb: 4, border: '1px solid #000', p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            1. Select the Priority of Technology as available at respective Centre
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {[1, 2, 3, 4, 5].map((num) => (
              <Box key={num} sx={{ flex: '1 1 18%', minWidth: 150 }}>
                <TextField
                  fullWidth
                  label={`${num}.`}
                  value={formData.priority[num - 1]}
                  onChange={handlePriorityChange(num - 1)}
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* Centre Selection */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            2. Select the Centre
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {['PSTC Karachi', 'PSTC Lahore', 'PSTC Peshawar', 'PSTC Quetta', 'CM&FT Daska'].map((center) => (
              <Box
                key={center}
                sx={{
                  border: '1px solid #000',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  bgcolor: formData.center === center ? '#e0e0e0' : 'transparent',
                }}
                onClick={() => setFormData({ ...formData, center })}
              >
                <Typography>{center}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* (rest of component continues unchanged) */}
        {/* ... */}
      </Paper>
    </Container>
  );
};

export default ApplicationFormView;
