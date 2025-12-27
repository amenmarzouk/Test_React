import * as React from 'react';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { CategoryNewEditForm } from 'src/sections/categories/category-new-edit-form';

export const FormDialog = ({ open, onClose }) => (
  <Dialog open={open} onClose={onClose}>
    <DialogTitle>Subscribe</DialogTitle>
    <DialogContent>
      <CategoryNewEditForm />
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Cancel</Button>
      <Button type="submit" form="subscription-form">
        Subscribe
      </Button>
    </DialogActions>
  </Dialog>
);
