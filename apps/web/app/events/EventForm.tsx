'use client';

import { useForm } from 'react-hook-form';

type FormValues = {
  name: string;
  date: string;
};

type Props = {
  onAdd: (data: FormValues) => void;
};

export default function EventForm({ onAdd }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { name: '', date: '' },
    mode: 'onBlur',
  });

  const onSubmit = (data: FormValues) => {
    onAdd(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Event Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Event Name
        </label>
        <input
          id="name"
          type="text"
          className="mt-1 w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="e.g., Tech Meetup"
          autoComplete="off"
          {...register('name', {
            required: 'Event name is required',
            minLength: { value: 2, message: 'At least 2 characters' },
          })}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        )}
      </div>

      {/* Event Date */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium">
          Date
        </label>
        <input
          id="date"
          type="date"
          className="mt-1 w-full rounded-xl border border-gray-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          {...register('date', { required: 'Date is required' })}
        />
        {errors.date && (
          <p className="mt-1 text-xs text-red-600">{errors.date.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-700 disabled:opacity-50"
        >
          Add Event
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-xl border px-4 py-2 text-sm font-medium shadow-sm hover:bg-gray-50"
        >
          Reset
        </button>
      </div>
    </form>
  );
}