import {BrowserRouter as Router,Routes ,Route, Outlet} from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getStatus } from '../store/user/userSlice.js';
import HomePage from '@/pages/home-page/home.jsx';
import LoginPage from '@/pages/user/login.jsx';
import RegisterPage from '@/pages/user/register.jsx';
import ProfilePage from '@/pages/user/profile.jsx';
import ForgotPasswordPage from '../pages/user/forgotPassword.jsx';
import NotFound from '@/pages/not-found';
import ShopLayout from '@/layouts/ShopLayout.jsx';
import ShoppingAccount from '@/pages/shop/account.jsx';
import ShoppingCheckout from '@/pages/shop/checkout.jsx';
import ShoppingListing from '@/pages/shop/listing.jsx';
import ShoppingDetail from '@/pages/shop/detail.jsx';
import ShoppingCart from "@/pages/shop/cartPage.jsx";
import ShoppingHome from '@/pages/home-page/home.jsx';
import UserLayout from '@/layouts/UserLayout.jsx';
import ShoppingOrders from '@/pages/shop/order.jsx';
import OrderSuccessPage from '@/pages/shop/orderSuccess.jsx'; // Add this import

import AdminPage from '../pages/admin/Page.jsx';
import AddCategoryPage from "../pages/admin/Categories/addDisplay.jsx";
import ViewCategoriesPage from "../pages/admin/Categories/viewCategoriesDisplay.jsx";
import CategoryDetailsPage from "../pages/admin/Categories/categoryDetailsDisplay.jsx";
import AddBrandPage from "../pages/admin/Brands/addDisplay.jsx";
import ViewProductsPage from "../pages/admin/Products/viewProductsDisplay.jsx";
import AddProductPage from "../pages/admin/Products/addProductDisplay.jsx";

import AdminProductDetailPage from "../pages/admin/Products/productDetailDisplay.jsx";
import AdminBrandsPage from "../pages/admin/Brands/viewBrandsDisplay.jsx";
import AdminCustomersPage from "../pages/admin/Customer/viewCustomers.jsx";
import CheckAuth from '@/components/common/checkAuth.jsx';
import UnauthPage from '@/pages/unauth-page';

import AdminRevenuesPage from "../pages/admin/Revenue/revenuesPage.jsx";
import AdminSoftDedeltedProductsPage from "../pages/admin/Products/softDeletedProduct.jsx";

import AdminStaffsPage from "../pages/admin/Staff/viewStaffs.jsx";
import AdminAddingStaffPage from "../pages/admin/Staff/addStaff.jsx";

import AdminOrdersPage from "../pages/admin/Orders/viewOrders.jsx";
import AdminOrderDetailsPage from "../pages/admin/Orders/viewOrderDetails.jsx";

import AdminDashBoardPage from "../pages/admin/DashBoard/dashboardPage.jsx";
import AdminMetricsPage from "../pages/admin/MetricsEachMonth/metricsPage.jsx";

import ProfileInformation from '@/components/common/ProfileInformation.jsx';
import StaffInformation from '@/components/staff/StaffInformation.jsx'
import UserPassword from '@/components/common/UserPassword.jsx'
import ProductReviewList from '@/components/admin/Content/Product/ProductReviewList.jsx';
import ProductReviewCard from '@/components/admin/Content/Product/ProductReviewCard.jsx';
import ProductReviewDetail from '@/components/admin/Content/Product/ProductReviewDetail.jsx';
const AppRoute = () => {
    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(getStatus());
    }, []);
    
    const { user, isAuthenticated } = useSelector((state) => state.user);
    
    
    
    // console.log(user);
    
    return (
        <Router>
            <Routes>
                <Route element={<ShopLayout/>}>
                    {/* Home */}
                    <Route path='/' element={
                        <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                            <ShoppingHome/>
                        </CheckAuth>
                    } />

                    {/* User */}
                    <Route path='/user' element={
                        <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                            <Outlet />
                        </CheckAuth>
                    }>
                        <Route path="login" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <LoginPage />
                            </CheckAuth>
                        } />
                        <Route path="register" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <RegisterPage />
                            </CheckAuth>
                        } />
                        <Route path="forgot-password" element={<ForgotPasswordPage />} />
                        <Route path="profile" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <ProfilePage />
                            </CheckAuth>
                            
                        } />
                        <Route path="profiles" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <ProfilePage />
                            </CheckAuth>

                        } />
                        <Route path="address" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <ProfilePage />
                            </CheckAuth>

                        } />
                        <Route path="password" element={
                                <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                    <ProfilePage />
                                </CheckAuth>
                            } />
                         <Route path="orderHistory" element={
                                <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                    <ProfilePage />
                                </CheckAuth>
                            } />
                            <Route path="orderHistory/:orderId" element={
                                <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                    <ProfilePage />
                                </CheckAuth>
                            } /> 
                            <Route path="reviews" element={
                                <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                    <ProfilePage />
                                </CheckAuth>
                            } />   
                    </Route>
                
                    {/* Shop */}
                    <Route path='/shop' element={
                        <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                            <Outlet />
                        </CheckAuth>
                    }>
                        <Route path='home' element={<ShoppingHome />} />
                        <Route path='listing' element={<ShoppingListing />} />
                        <Route path='product/:id' element={<ShoppingDetail />} />
                        
                        {/* Protected Shop Routes */}
                        <Route element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <Outlet />
                            </CheckAuth>
                        }>
                            <Route path='cart' element={<ShoppingCart />} />
                            <Route path='checkout' element={<ShoppingCheckout />} />
                            <Route path='checkout/success' element={<OrderSuccessPage />} />
                            <Route path='account' element={<ShoppingAccount />} />
                            <Route path='orders' element={<ShoppingOrders />} />
                        </Route>
                    </Route>
                </Route>

                {/* Admin Routes */}
                <Route path='/admin' element={
                    <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                        <AdminPage />
                    </CheckAuth>
                }>

                    <Route path='dashboard' element={<AdminDashBoardPage/>}></Route>
                    <Route path='metrics' element={<AdminMetricsPage/>}></Route>
                    <Route path='categories'>
                        <Route path='add' element={<AddCategoryPage/>}>
                        </Route>
                        <Route path='view' element={<ViewCategoriesPage/>}>
                        </Route>
                        <Route path='detail/:id' element={<CategoryDetailsPage/>}>
                        </Route>
                    </Route>
                    <Route path='brands'>
                        <Route path='add' element={<AddBrandPage/>}>
                        </Route>
                        <Route path='view' element={<AdminBrandsPage/>}>
                        </Route>
                        <Route path='detail/:id' element={<AddBrandPage/>}>
                        </Route>
                    </Route>
                    <Route path='products'>
                        <Route path='view' element={<ViewProductsPage/>}>
                        </Route>
                        <Route path='add' element={<AddProductPage/>}>
                        </Route>
                        <Route path='detail/:id' element={<AdminProductDetailPage/>}>
                        </Route>
                        <Route path='soft-deleted' element={<AdminSoftDedeltedProductsPage/>}/>
                    </Route>
                    <Route path='staffs'>
                        <Route path='view' element={<AdminStaffsPage/>}/>
                        <Route path='add' element={<AdminAddingStaffPage/>}/>
                    </Route>
                    <Route path='customers' element={<AdminCustomersPage/>}/>
                    <Route path='revenues' element={<AdminRevenuesPage/>}></Route>
                    <Route path ='orders' >
                        <Route path="view" element={<AdminOrdersPage/>}></Route>
                        <Route path='detail/:id' element={<AdminOrderDetailsPage/>}></Route>
                    </Route>
                    
                    <Route path='products-reviews' element={<ProductReviewList />} />
                    <Route path='products-reviews/:productId' element={<ProductReviewDetail />}/>
                    <Route path='settings'>
                        <Route path="profile" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <ProfileInformation/>
                            </CheckAuth>
                                } />
                        <Route path="profileStaff" element={
                        <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                            <StaffInformation/>
                        </CheckAuth>
                            } />
                        <Route path="change-password" element={
                            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                                <UserPassword/>
                            </CheckAuth>
                                } />   
                        
                    </Route>
                </Route>
                <Route path="/unauth-page" element={<UnauthPage />} />
                <Route path='*' element={<NotFound />} />
            </Routes>
        </Router>
    );
};

export default AppRoute;