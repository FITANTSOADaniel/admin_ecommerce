import type { CardProps } from '@mui/material/Card';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';

import * as React from 'react';
import { useEffect } from 'react';

import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Snackbar from '@mui/material/Snackbar';
import { Menu, MenuItem } from '@mui/material';
import TextField from '@mui/material/TextField';
import EditIcon from '@mui/icons-material/Edit';
import CardHeader from '@mui/material/CardHeader';
import DialogTitle from '@mui/material/DialogTitle';
import DeleteIcon from '@mui/icons-material/Delete';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CircularProgress from '@mui/material/CircularProgress';
import DialogContentText from '@mui/material/DialogContentText';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import { addData, updateData, deleteData, listenData, getDataById } from "src/firebase/firebase-service";

import { Iconify } from 'src/components/iconify';
// ----------------------------------------------------------------------

interface Category {
  id?: string;
  name: string;
  description: string;
}

interface AnalyticsOrderTimelineProps extends CardProps {
  title?: string;
  subheader?: string;
  list: {
    id: string;
    type: string;
    title: string;
    time: string | number | null;
  }[];
  onCategorySelected?: (id: string) => void;
}

export function AnalyticsOrderTimeline({
  onCategorySelected,
  title,
  subheader,
  list,
  sx,
  ...other
}: AnalyticsOrderTimelineProps) {

  const [open, setOpen] = React.useState(false);
  const [openSnackBar, setOpenSnackBar] = React.useState(false);
  const [openSnackBarDelete, setOpenSnackBarDelete] = React.useState(false);
  const [onUpdate, setOnUpdate] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [idTD, setIdTD] = React.useState("");
  const [openConfirmation, setOpenConfirmation] = React.useState(false);
  const [selectCat, setSelectCat] = React.useState<Category>({ id: "", name: "", description: "" });
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [newCategory, setNewCategory] = React.useState<Category>({ name: "", description: "" });
  const [snackbarMessage, setSnackbarMessage] = React.useState("");

  useEffect(() => {
    const unsubscribe = listenData("categories", (data: Category[]) => setCategories(data as Category[]));
    return () => unsubscribe();
  }, []);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedCatId, setSelectedCatId] = React.useState<string | null>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, catId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedCatId(catId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedCatId(null);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleAddCategory = async () => {
    if (newCategory.name.trim() === "") return;
    setLoading(true);
    await addData("categories", {
      ...newCategory,
      createdAt: new Date()
    });
    setNewCategory({ name: "", description: "" });
    setLoading(false);
    setOpen(false);
    setSnackbarMessage("Catégorie ajoutée avec succès!");
    setOpenSnackBar(true);
  };

  const handleUpdate = async (id?: string) => {
    if (!id) return;
    try {
      const category = await getDataById("categories", id) as Category | null;
      if (category) {
        setSelectCat(category);
        setNewCategory({ name: category.name, description: category.description });
        setOnUpdate(true);
        setOpen(true);
        setIdTD(id);
      }
    } catch (error) {
      console.error("Error fetching category:", error);
    }
  };

  const handleUpdateCategory = async () => {
    if (!idTD) return;
    setLoading(true);
    await updateData("categories", idTD, newCategory);
    setNewCategory({ name: "", description: "" });
    setLoading(false);
    setOpen(false);
    setSnackbarMessage("Catégorie modifiée avec succès!");
    setOpenSnackBar(true);
    setOnUpdate(false);
    setSelectCat({ id: "", name: "", description: "" });
    setIdTD("");
  };

  const handleDelete = (id?: string) => {
    if (!id) return;
    setOpenConfirmation(true);
    setIdTD(id);
  };

  const handleDeleteCategory = async () => {
    if (!idTD) return;
    await deleteData("categories", idTD);
    setOpenConfirmation(false);
    setOpenSnackBarDelete(true);
    setIdTD("");
  };

  const handleClose = () => {
    setOpen(false);
    setOnUpdate(false);
    setOpenConfirmation(false);
    setSelectCat({ id: "", name: "", description: "" });
    setNewCategory({ name: "", description: "" });
    setLoading(false);
  };

  const handleCloseSnackBar = (
    event?: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') return;
    setOpenSnackBar(false);
    setOpenSnackBarDelete(false);
  };

  return (
    <Card sx={sx} {...other}>
      <CardHeader title={title} subheader={subheader} />

      <Button
        style={{ marginLeft: 30 }}
        variant="contained"
        color="inherit"
        startIcon={<Iconify icon="mingcute:add-line" />}
        onClick={handleClickOpen}
      >
        ajouter
      </Button>

      <ul style={{ listStyle: 'none', padding: 0, maxWidth: '600px', margin: '20px auto' }}>
        {categories.map((cat) => (
          <li
            key={cat.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 15px',
              margin: '8px 0',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onClick={() => onCategorySelected?.(cat.id!)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MoreVertIcon
                style={{
                  cursor: 'pointer',
                  fontSize: '20px',
                  transition: 'transform 0.2s',
                }}
                onClick={(e) => handleMenuOpen(e as any, cat.id!)}
              />

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl) && selectedCatId === cat.id}
                onClose={handleMenuClose}
              >
                <MenuItem onClick={() => { handleUpdate(cat.id); handleMenuClose(); }}>
                  <EditIcon style={{ marginRight: 8, color: '#3498db' }} />
                  Modifier
                </MenuItem>
                <MenuItem onClick={() => { handleDelete(cat.id); handleMenuClose(); }}>
                  <DeleteIcon style={{ marginRight: 8, color: '#e74c3c' }} />
                  Supprimer
                </MenuItem>
              </Menu>
              <div>
                <span style={{ fontWeight: 'bold', color: '#2c3e50' }}>{cat.name}</span><br />
                <span style={{ color: '#34495e' }}>{cat.description}</span>
              </div>
            </div>
            <ArrowForwardIosIcon
                style={{
                  cursor: 'pointer',
                  fontSize: '20px',
                  transition: 'transform 0.2s',
                }}
              />
          </li>
        ))}
      </ul>

      {/* Dialog ajout / modification */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{!onUpdate ? "Ajouter une catégorie" : "Modifier la catégorie"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Nom de la catégorie"
            type="text"
            fullWidth
            variant="standard"
            value={newCategory.name}
            onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Description de la catégorie"
            type="text"
            fullWidth
            variant="standard"
            value={newCategory.description}
            onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Annuler</Button>
          {loading ? (
            <CircularProgress size="20px" color="inherit" style={{ marginInline: 30 }} />
          ) : !onUpdate ? (
            <Button onClick={handleAddCategory} autoFocus>Ajouter</Button>
          ) : (
            <Button onClick={handleUpdateCategory} autoFocus>Modifier</Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Dialog confirmation suppression */}
      <Dialog open={openConfirmation} onClose={handleClose}>
        <DialogTitle>Suppression</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Voulez-vous vraiment supprimer cette catégorie ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Annuler</Button>
          {loading ? (
            <CircularProgress size="20px" color="inherit" style={{ marginInline: 30 }} />
          ) : (
            <Button onClick={handleDeleteCategory} autoFocus color="error">Supprimer</Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Snackbar succès ajout / update */}
      <Snackbar
        open={openSnackBar}
        autoHideDuration={3000}
        onClose={handleCloseSnackBar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        style={{ marginTop: 50, marginRight: 20 }}
      >
        <Alert onClose={handleCloseSnackBar} severity="success" variant="filled" sx={{ width: '100%', fontSize: "1rem" }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Snackbar suppression */}
      <Snackbar
        open={openSnackBarDelete}
        autoHideDuration={3000}
        onClose={handleCloseSnackBar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        style={{ marginTop: 50, marginRight: 20 }}
      >
        <Alert onClose={handleCloseSnackBar} severity="success" variant="filled" sx={{ width: '100%', fontSize: "1rem" }}>
          Catégorie supprimée avec succès!
        </Alert>
      </Snackbar>
    </Card>
  );
}
