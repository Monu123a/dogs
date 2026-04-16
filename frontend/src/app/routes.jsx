import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { MapSearchPage } from "./pages/MapSearchPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { RoleSelectionPage } from "./pages/RoleSelectionPage";
import { UserDashboard } from "./pages/dashboards/UserDashboard";
import { VetDashboard } from "./pages/dashboards/VetDashboard";
import { NGODashboard } from "./pages/dashboards/NGODashboard";
import { ServiceProviderDashboard } from "./pages/dashboards/ServiceProviderDashboard";
import { SellerDashboard } from "./pages/dashboards/SellerDashboard";
import { AdminDashboard } from "./pages/dashboards/AdminDashboard";
import { VetRegistrationPage } from "./pages/VetRegistrationPage";
import { NGORegistrationPage } from "./pages/NGORegistrationPage";
import { RescuePage } from "./pages/RescuePage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { AdoptionCenterPage } from "./pages/AdoptionCenterPage";
import { DogDetailPage } from "./pages/DogDetailPage";

export const router = createBrowserRouter([
{
  path: "/",
  Component: LandingPage
},
{
  path: "/map",
  Component: MapSearchPage
},
{
  path: "/login",
  Component: LoginPage
},
{
  path: "/signup",
  Component: SignupPage
},
{
  path: "/role-selection",
  Component: RoleSelectionPage
},
{
  path: "/dashboard/user",
  Component: UserDashboard
},
{
  path: "/dashboard/vet",
  Component: VetDashboard
},
{
  path: "/dashboard/ngo",
  Component: NGODashboard
},
{
  path: "/dashboard/service-provider",
  Component: ServiceProviderDashboard
},
{
  path: "/dashboard/seller",
  Component: SellerDashboard
},
{
  path: "/dashboard/admin",
  Component: AdminDashboard
},
{
  path: "/register/vet",
  Component: VetRegistrationPage
},
{
  path: "/register/ngo",
  Component: NGORegistrationPage
},
{
  path: "/rescue",
  Component: RescuePage
},
{
  path: "/marketplace",
  Component: MarketplacePage
},
{
  path: "/adoption",
  Component: AdoptionCenterPage
},
{
  path: "/adoption/:dogId",
  Component: DogDetailPage
}]
);