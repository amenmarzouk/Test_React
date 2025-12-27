import { mutate } from 'swr';
import { useState } from 'react';
import { Zoom, toast, ToastContainer } from 'react-toastify';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import { DataGrid, gridClasses, GridActionsCellItem } from '@mui/x-data-grid';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import axios from 'src/utils/axiosinstance';
import { endpoints } from 'src/utils/axios';

import { useGetCategories } from 'src/actions/category';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import {
  RenderCellCategory,
  RenderCellCreatedAt,
  RenderCellUpdatedAt,
  RenderCellDescription,
} from '../categories-table-row';

export function CategoryListView() {
  const confirmRows = useBoolean();
  const router = useRouter();
  const [id, setId] = useState();
  const { categories, categoriesLoading } = useGetCategories();

  const [selectedRowIds, setSelectedRowIds] = useState([]);

  const handleDeleteRows = async () => {
    try {
      await axios.delete(`${endpoints.categories}/${id}`);
      mutate(endpoints.categories);
      toast.success('Delete success', {
        onClose: () => {
          router.push(paths.dashboard.category.root);
        },
      });
    } catch (error) {
      console.error(error);
      toast.error(`${error.message}`, {});
    }
  };

  const handleEditRow = (idE) => {
    router.push(paths.dashboard.category.edit(idE));
  };

  const columns = [
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      minWidth: 200,
      hideable: false,
      renderCell: (params) => <RenderCellCategory params={params} />,
    },
    {
      field: 'createdAt',
      headerName: 'Created at',
      flex: 1,
      Width: 200,
      renderCell: (params) => <RenderCellCreatedAt params={params} />,
    },
    {
      field: 'updatedAt',
      headerName: 'Updated at',
      flex: 1,
      Width: 200,
      renderCell: (params) => <RenderCellUpdatedAt params={params} />,
    },

    {
      field: 'description',
      headerName: 'Description',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => <RenderCellDescription params={params} />,
    },
    {
      type: 'actions',
      field: 'actions',
      headerName: ' ',
      align: 'right',
      headerAlign: 'right',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      getActions: (params) => [
        <GridActionsCellItem showInMenu icon={<Iconify icon="solar:eye-bold" />} label="View" />,
        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          label="Edit"
          onClick={() => handleEditRow(params.row.id)}
        />,
        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          label="Delete"
          onClick={() => {
            setId(params.row.id);
            confirmRows.onTrue();
          }}
          sx={{ color: 'error.main' }}
        />,
      ],
    },
  ];
  return (
    <>
      <DashboardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <ToastContainer
          position="top-center"
          autoClose={250}
          hideProgressBar
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          draggable
          theme="light"
          transition={Zoom}
        />
        <CustomBreadcrumbs
          heading="Categories List"
          links={[{ name: 'categories ', href: paths.dashboard.category.root }]}
          action={
            <Button
              component={RouterLink}
              href={paths.dashboard.category.new}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              New Category
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />
        {selectedRowIds.length > 0 && (
          <Button
            variant="outlined"
            startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
            color="error"
            sx={{ alignSelf: 'flex-end', width: 160, height: 50, mb: 2 }}
          >
            delete Selected
          </Button>
        )}
        <Card
          sx={{
            flexGrow: { md: 1 },
            display: { md: 'flex' },
            height: { xs: 800, md: 2 },
            flexDirection: { md: 'column' },
          }}
        >
          <DataGrid
            checkboxSelection
            disableRowSelectionOnClick
            rows={categories}
            loading={categoriesLoading}
            columns={columns}
            getRowHeight={() => 'auto'}
            pageSizeOptions={[5, 10, 25]}
            initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            onRowSelectionModelChange={(newSelectionModel) => setSelectedRowIds(newSelectionModel)}
            sx={{ [`& .${gridClasses.cell}`]: { alignItems: 'center', display: 'inline-flex' } }}
          />
        </Card>
      </DashboardContent>

      <ConfirmDialog
        open={confirmRows.value}
        onClose={confirmRows.onFalse}
        title="Delete"
        content={
          <>
            Are you sure want to delete <strong> {id ? 1 : selectedRowIds.length} </strong> items?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteRows();
              confirmRows.onFalse();
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}
