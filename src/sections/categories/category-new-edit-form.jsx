import { mutate } from 'swr';
import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
/* import toast, { Toaster } from 'react-hot-toast'; */
import { Zoom, toast, ToastContainer } from 'react-toastify';

import Card from '@mui/material/Card';
import { Button } from '@mui/material';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios';
import axios from 'src/utils/axiosinstance';

import { Iconify } from 'src/components/iconify';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export const NewCategorySchema = zod.object({
  name: zod.string().min(1, { message: 'Name is required!' }),
  slug: zod.string().min(1, { message: 'Slug is required!' }),
  description: zod.string().min(1, { message: 'Description is required!' }),
  icon: schemaHelper.file({ message: { required_error: 'Icon is required!' } }),
});

// ----------------------------------------------------------------------

export function CategoryNewEditForm({ currentCategory }) {
  const router = useRouter();
  const [preview, setPreview] = useState();

  const defaultValues = useMemo(
    () => ({
      name: currentCategory?.name || '',
      slug: currentCategory?.slug || '',
      description: currentCategory?.description || '',
      icon: currentCategory?.icon || null,
    }),
    [currentCategory]
  );

  const methods = useForm({
    resolver: zodResolver(NewCategorySchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    clearErrors,
    formState: { isSubmitting, errors },
  } = methods;

  const values = watch();

  useEffect(() => {
    if (currentCategory) {
      setPreview(currentCategory.icon);
      reset(defaultValues);
    }
  }, [currentCategory, defaultValues, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setValue('icon', file);
    clearErrors('icon');
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = handleSubmit(async (data) => {
    const formData = new FormData();
    try {
      formData.append('name', data.name);
      formData.append('slug', data.slug);
      formData.append('description', data.description);
      if (data.icon instanceof File) {
        formData.append('icon', data.icon);
      }

      if (currentCategory) {
        formData.append('_method', 'PUT');
        const res = await axios.post(`${endpoints.categories}/${currentCategory.id}`, formData);
        mutate(`${endpoints.categories}/${currentCategory.id}`, undefined, { revalidate: true });
      } else {
        const res = await axios.post(endpoints.categories, formData);
        reset();
      }
      mutate(endpoints.categories, undefined, { revalidate: true });
      toast.success(`${currentCategory ? 'update' : 'add '} success`, {
        onClose: () => {
          router.push(paths.dashboard.category.root);
        },
      });
    } catch (error) {
      toast.error(`${error.message}`, {});
      console.error(error);
    }
  });

  const renderDetails = (
    <Card>
      <CardHeader title="Details" sx={{ mb: 3 }} titleTypographyProps={{ fontSize: '20px' }} />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Field.Text name="name" label="Category Name" />
        <Field.Text name="slug" label="Category Slug" />

        <Field.Text name="description" label="Category Description" />
        <Button
          component="label"
          role={undefined}
          variant="contained"
          startIcon={<Iconify icon="eva:upload-fill" />}
          sx={{ width: 300, backgroundColor: '#1976d2' }}
        >
          Upload category icon
          <input type="file" onChange={handleImageChange} hidden name="icon" accept="image/*" />
        </Button>
        {errors.icon && (
          <div style={{ fontSize: 15, color: 'red', fontWeight: '200' }}>{errors.icon.message}</div>
        )}

        {preview && <img src={preview} alt="Preview" style={{ width: '500px', height: '500px' }} />}
      </Stack>
    </Card>
  );

  const renderActions = (
    <LoadingButton type="submit" variant="contained" size="large" loading={isSubmitting}>
      {!currentCategory ? 'add category' : 'Save changes'}
    </LoadingButton>
  );

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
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
        {renderDetails}

        {renderActions}
      </Stack>
    </Form>
  );
}
