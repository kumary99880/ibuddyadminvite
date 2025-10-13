import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Dashboard from './Dashboard'
import Login from './Login'
import AdminLayout from './layouts/AdminLayout'
import ContestIndex from './contests/ContestIndex'
import { AuthProvider } from './contexts/AuthContext'
import CreateContest from './contests/CreateContest'
import EditContest from './contests/EditContest'
import { ToastContainer } from 'react-toastify'
import SlidesIndex from './masters/slides/SlidesIndex'
import PostsIndex from './posts/PostsIndex'
import PostDetails from './posts/PostDetails'
import UsersIndex from './users/UsersIndex'
import NotificationsIndex from './notifications/NotificationsIndex'
import CreateNotificaiton from './notifications/CreateNotificaiton'
import EventCategories from './events/EventCategories'
import EventsIndex from './events/EventsIndex'
import GiftCardBrandsIndex from './giftCardBrands/GiftCardBrandsIndex'
import { AppProvider } from './contexts/AppContext'
import ContestDetails from './contests/ContestDetails'
import VariantsIndex from './giftCardVariants/VariantsIndex'
import VariantDetail from './giftCardVariants/VariantDetail'
import UploadBulkCouponForm from './giftCardVariants/components/UploadBulkCouponForm'
import TargetIndex from './targets/TargetIndex'
import CouponsIndex from './coupons/CouponsIndex'
import CreateCoupon from './coupons/CreateCoupon'
import EditCoupon from './coupons/EditCoupon'
import CategoriesIndex from './businessCategories/CategoriesIndex'
import TransactionsIndex from './transactions/TransactionsIndex'
import UserDetail from './users/UserDetail'
import AdvertisementIndex from './advertisements/AdvertisementIndex'
import AdvertismentDetail from './advertisements/AdvertismentDetail'
import { EventView } from './events/EventView'
import CreateEvent from './events/CreateEvent'
import VoucherIndex from './Vouchers/VoucherIndex'
import CreateVoucher from './Vouchers/CreateVoucher'
import { ViewVoucher } from './Vouchers/ViewVoucher'
import EditVoucher from './Vouchers/EditVoucher'
import BusinessIndex from './businesses/BusinessIndex'
import UserReport from './reports/UserReport'
import SpinnerIndex from './Spinner/SpinnerIndex'
import CreateSpinner from './Spinner/CreateSpinner'
import EventTicketIndex from './EventTickets/EventTicketIndex'
import EventTicketView from './EventTickets/EventTicketView'
import DownloadLinkIndex from './DownloadsLink/DownloadLinkIndex'
import ContestCategoryIndex from './ContestCategory/ContestCategoryIndex'
import PostreportIndex from './PostReportRemark/PostRemarkIndex'
import PostReportIndex from './posts/PostReportIndex'
import McqIndex from './MCQ/McqIndex'
import CommentsIndex from './comments/CommentsIndex'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ToastContainer
        hideProgressBar
      />
      <AuthProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route path='/' element={<Navigate to={'/dashboard'} />}></Route>
              <Route path={'/login'} element={<Login />}></Route>
              <Route element={<AdminLayout />}>
                <Route path='/dashboard' element={<Dashboard />}></Route>
                <Route path='/contests' element={<ContestIndex />}></Route>
                <Route path='/contest/create' element={<CreateContest />}></Route>
                <Route path='/contests/:id/edit' element={<EditContest />}></Route>
                <Route path='/contests/:id' element={<ContestDetails />}></Route>

                <Route path='/comments' element={<CommentsIndex />}></Route>
 

                <Route path='/posts' element={<PostsIndex />}></Route>
                <Route path='/posts/:id' element={<PostDetails />}></Route>

                {/* MCQ */}
                {/* <route path='/mcq' element={<McqIndex/>}/> */}
                <Route path='/mcq' element={<McqIndex/>}></Route>


                <Route path='/users' element={<UsersIndex />}></Route>
                <Route path='/users/:id' element={<UserDetail />}></Route>
                <Route path='/transactions' element={<TransactionsIndex />}></Route>


                <Route path='/slides' element={<SlidesIndex />}></Route>

                <Route path='/notifications' element={<NotificationsIndex />}></Route>
                <Route path='/notification/create' element={<CreateNotificaiton />}></Route>

                <Route path='/vouchers' element={<VoucherIndex />}></Route>
                <Route path='/vouchers/create' element={<CreateVoucher />}></Route>
                <Route path='/vouchers/:id/edit' element={<EditVoucher />}></Route>
                <Route path='/vouchers/:id' element={<ViewVoucher />}></Route>



                <Route path='/link-clicks' element={<DownloadLinkIndex />}></Route>

                <Route path='/events' element={<EventsIndex />}></Route>
                <Route path='/event/create' element={<CreateEvent />}></Route>
                <Route path='/events/:id/edit' element={<CreateEvent />}></Route>
                <Route path='/events/:id' element={<EventView />}></Route>

                {/* event Tickets */}
                <Route path='/tickets' element={<EventTicketIndex />}></Route>
                <Route path='/tickets/:id' element={<EventTicketView />}></Route>


                <Route path='/event/categories' element={<EventCategories />}></Route>

                <Route path='/gift-card-brands' element={<GiftCardBrandsIndex />}></Route>

                {/* spinner */}
                <Route path='/spinners' element={<SpinnerIndex />}></Route>
                <Route path='/spinners/create' element={<CreateSpinner />}></Route>


                  {/* post remark Reports */}
                 <Route path='/posts-remarks' element={<PostreportIndex />}></Route>
                 <Route path='/post-reports' element={<PostReportIndex />}></Route>

                <Route path='/gift-card-variants' element={<VariantsIndex />}></Route>

                <Route path='/gift-card-variants/:id' element={<VariantDetail />}></Route>

                <Route path='/gift-cards-bulk-upload' element={<UploadBulkCouponForm />}></Route>

                <Route path='/targets' element={<TargetIndex />}></Route>

                <Route path='/advertisements' element={<AdvertisementIndex />}></Route>
                <Route path='/advertisements/:id' element={<AdvertismentDetail />}></Route>


                <Route path='/coupons' element={<CouponsIndex />}></Route>
                <Route path='/coupon/create' element={<CreateCoupon />}></Route>
                <Route path='/coupons/:id/edit' element={<EditCoupon />}></Route>


                <Route path='/business/categories' element={<CategoriesIndex />}></Route>

                <Route path='/contest-categories' element={<ContestCategoryIndex />}></Route>

                <Route path='/businesses' element={<BusinessIndex />}></Route>

                <Route path='/users-report' element={<UserReport />}></Route>

              </Route>
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </AuthProvider>
    </>
  )
}

export default App
