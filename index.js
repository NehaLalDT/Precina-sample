import React, { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import SectionTitle from 'components/atoms/PatientChart/SectionTitle';
import RichEditor from '../Editor/RichEditor';
import { getPatientAllergies } from 'api/patient';
import { useAuth } from 'auth/useAuth';

export default function Allergies({ patientId }) {
  const { user, hasPermission } = useAuth();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  const canView = hasPermission('PATIENT_ALLERGIES_READ');
  const canEdit = hasPermission('PATIENT_ALLERGIES_WRITE');

  useEffect(() => {
    if (!canView) return;

    async function fetchAllergies() {
      const data = await getPatientAllergies(patientId);
      setContent(data);
      setLoading(false);
    }

    fetchAllergies();
  }, [patientId, canView]);

  if (!canView) return null;
  if (loading) return null;

  return (
    <div
      style={{
        maxWidth: '396px',
        width: '100%',
        height: '352px',
        borderRadius: '16px',
        background: 'white',
      }}
    >
      <Grid container p={3}>
        <SectionTitle
          label="Allergy"
          title="Allergy"
          editable={canEdit}
        />
        <Grid
          container
          mt={1}
          sx={{
            maxHeight: '292px',
            overflowX: 'hidden',
            width: '100%',
          }}
        >
          <RichEditor
            readOnly={!canEdit}
            value={content}
            onSave={(newValue) =>
              auditAndSave(patientId, newValue)
            }
          />
        </Grid>
      </Grid>
    </div>
  );
}

