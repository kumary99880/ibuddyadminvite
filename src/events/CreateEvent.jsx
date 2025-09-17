import React, { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import PrimaryButton from '../components/PrimaryButton'
import InputLabel from '../components/InputLabel'
import TextBox from '../components/TextBox'
import InputError from '../components/InputError'
import { Editor } from '@tinymce/tinymce-react'
import FileUploader from '../components/FileUploader'
import Select from '../components/Select'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'
import { LoaderCircle } from 'lucide-react'

// Google Maps
import { GoogleMap, useJsApiLoader, InfoBox } from '@react-google-maps/api'
import ReactGoogleAutocomplete from 'react-google-autocomplete'

export default function CreateEvent() {
  const { id } = useParams()
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      title: '',
      slug: '',
      phone: '',
      event_category: '',
      description: '',
      image: '',
      date_from: '',
      date_to: '',
      time_from: '',
      time_to: '',
     
      google_link: '',
      lat: '',
      lng: ''
    }
  })

  const data = watch()
  const [cats, setCats] = useState([])
  const [imageUrl, setImageUrl] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [address, setAddress] = useState('')

  const navigate = useNavigate()

  const time_from = watch('time_from')
  const time_to = watch('time_to')
  const date_from = watch('date_from')
  const date_to = watch('date_to')

  // Validate date range
  useEffect(() => {
    if (date_from && date_to) {
      const from = new Date(date_from)
      const to = new Date(date_to)
      if (to <= from) {
        setValue('date_to', '')
      }
    }
  }, [date_from, date_to, setValue])

  // Validate time range
  useEffect(() => {
    if (time_from && time_to) {
      const [fromHours, fromMinutes] = time_from.split(':').map(Number)
      const [toHours, toMinutes] = time_to.split(':').map(Number)
      const fromTotal = fromHours * 60 + fromMinutes
      const toTotal = toHours * 60 + toMinutes

      if (toTotal <= fromTotal) {
        setValue('time_to', '')
      }
    }
  }, [time_from, time_to, setValue])

  // Google Maps setup
  const [map, setMap] = useState(null)
  const onLoad = useCallback((mapInstance) => {
    setMap(mapInstance)
  }, [])
  const onUnmount = useCallback(() => setMap(null), [])

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_MAP_KEY,
    libraries: ['places'] // 👈 important
  })

  useEffect(() => {
    if (map && data.lat && data.lng) {
      map.panTo({ lat: Number(data.lat), lng: Number(data.lng) })
    }
  }, [data.lat, data.lng, map])

  // Fetch categories
  useEffect(() => {
    axios
      .get(import.meta.env.VITE_BASE_URL + '/business/event-categories', {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
      })
      .then((res) => {
        if (res.data.success) setCats(res.data.data)
      })
  }, [])

  // Fetch event details if editing
  useEffect(() => {
    if (!id) return
    ;(async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/business/events/${id}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          }
        )

        if (res.data.success) {
          const event = res.data.data
          event.event_category = event.event_category?._id || event.event_category
          setImageUrl(event.image || null)
         
          reset(event)
        }
      } catch (error) {
        console.error('Failed to load event:', error)
      }
    })()
  }, [id, reset])

  // Submit handler
  async function onSubmit(form) {
    try {
      setIsLoading(true)
      const formData = new FormData()
      for (const key in form) {
        formData.append(key, form[key])
      }

      const url = id
        ? `${import.meta.env.VITE_BASE_URL}/admin/events/${id}`
        : `${import.meta.env.VITE_BASE_URL}/admin/events`
      const method = id ? 'put' : 'post'

      await axios({
        method,
        url,
        data: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })

      toast.success(`Event ${id ? 'updated' : 'created'} successfully`)
      navigate('/events')
    } catch (err) {
      console.error('Submit error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='p-6 space-y-6 bg-base-100 min-h-screen'>
 <div className="relative">
      <div className="w-full pl-0">
        <h4 className="font-semibold text-xl mb-3">
          {id ? 'Edit Event' : 'Create New Event'}
        </h4>
        <form className="bg-white p-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Title */}
          <div className="mb-3">
            <InputLabel required>Title</InputLabel>
            <TextBox
              {...register('title', { required: 'Title is required' })}
              placeholder="Event Title"
            />
            <InputError message={errors.title?.message} />
          </div>

          {/* Phone */}
          <div className="mb-3">
            <InputLabel required>Phone</InputLabel>
            <TextBox
              {...register('phone', { required: 'Phone is required' })}
              placeholder="Phone Number"
            />
            <InputError message={errors.phone?.message} />
          </div>

          {/* Slug */}
          <div className="mb-3">
            <InputLabel required>Slug</InputLabel>
            <TextBox
              {...register('slug', { required: 'Slug is required' })}
              placeholder="URL Slug"
            />
            <InputError message={errors.slug?.message} />
          </div>

          {/* Category */}
          <div className="mb-3">
            <InputLabel required>Category</InputLabel>
            <Select
              {...register('event_category', { required: 'Category is required' })}
              className="w-full"
            >
              <option value="">Select Category</option>
              {cats.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.title}
                </option>
              ))}
            </Select>
            <InputError message={errors.event_category?.message} />
          </div>

          {/* Description */}
          <div className="mb-3">
            <InputLabel>Description</InputLabel>
            <Editor
              onEditorChange={(val) => setValue('description', val)}
              value={data.description}
              tinymceScriptSrc="/vendors/tinymce/tinymce.min.js"
              init={{
                menubar: false,
                plugins: 'lists',
                toolbar: 'undo redo | bold italic | bullist numlist'
              }}
            />
          </div>

          {/* Image */}
          <div className="mb-3">
            <InputLabel required>Image</InputLabel>
            <FileUploader
              onChange={(file) => setValue('image', file)}
              defaultUrl={imageUrl}
            />
            <InputError message={errors.image?.message} />
          </div>

          {/* Dates */}
          <div className="mb-3 flex gap-4">
            <div className="flex-1">
              <InputLabel required>Date From</InputLabel>
              <TextBox
                type="date"
                min={new Date().toISOString().split('T')[0]}
                {...register('date_from', { required: 'Start date is required' })}
              />
              <InputError message={errors.date_from?.message} />
            </div>
            <div className="flex-1">
              <InputLabel required>Date To</InputLabel>
              <TextBox
                type="date"
                min={new Date().toISOString().split('T')[0]}
                {...register('date_to', { required: 'End date is required' })}
              />
              <InputError message={errors.date_to?.message} />
            </div>
          </div>

          {/* Times */}
          <div className="mb-3 flex gap-4">
            <div className="flex-1">
              <InputLabel required>Time From</InputLabel>
              <TextBox
                type="time"
                {...register('time_from', { required: 'Start time is required' })}
              />
              <InputError message={errors.time_from?.message} />
            </div>
            <div className="flex-1">
              <InputLabel required>Time To</InputLabel>
              <TextBox
                type="time"
                {...register('time_to', { required: 'End time is required' })}
              />
              <InputError message={errors.time_to?.message} />
            </div>
          </div>

          {/* Location with Google Autocomplete */}
          <div className="rounded bg-white p-4 mt-2">
            <InputLabel>
              Location<span className="text-red-500">*</span>
            </InputLabel>

            <ReactGoogleAutocomplete
              apiKey={import.meta.env.VITE_MAP_KEY}
              className="w-full border-gray-300 px-2 py-1 text-sm rounded-md shadow-sm bg-transparent"
              placeholder="Search for a location"
              onPlaceSelected={(val) => {
                const lat = Number(val.geometry.location.lat())
                const lng = Number(val.geometry.location.lng())
          
                setValue('lat', lat)
                setValue('lng', lng)
                setAddress(val.formatted_address)
              }}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            {isLoaded && data.lat && data.lng && (
              <div className="h-64 w-full mt-2">
                <GoogleMap
                  mapContainerClassName="w-full h-64"
                  center={{ lat: Number(data.lat), lng: Number(data.lng) }}
                  zoom={14}
                  onLoad={onLoad}
                  onUnmount={onUnmount}
                  options={{
                    zoomControl: false,
                    fullscreenControl: false,
                    streetViewControl: false,
                    mapTypeControl: false
                  }}
                >
                  <InfoBox position={{ lat: Number(data.lat), lng: Number(data.lng) }}>
                    <div className="bg-orange-400 opacity-40 w-32 h-32 rounded-full" />
                  </InfoBox>
                </GoogleMap>
              </div>
            )}
          </div>

          {/* Google Link */}
          <div className="mb-3">
            <InputLabel required>Google Link</InputLabel>
            <TextBox
              {...register('google_link', { required: 'Google link is required' })}
              placeholder="Google Maps Share Link"
            />
            <InputError message={errors.google_link?.message} />
          </div>

          <button
          className='btn  btn-primary'
           disabled={isSubmitting} type="submit">
            {isLoading ? 'Please wait...' : id ? 'Edit Event' : 'Create Event'}
            {isLoading && (
              <LoaderCircle className="animate-spin h-5 w-5 text-white ml-2" />
            )}
          </button>
        </form>
      </div>
    </div>
    </div>
   
  )
}
