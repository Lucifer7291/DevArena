import AdminProblems from "../pages/admin/AdminProblems";
import CreateProblem from "../pages/admin/CreateProblem";
import EditProblem from "../pages/admin/EditProblem";

import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

import Home from "../pages/public/Home";
import Courses from "../pages/public/Courses";
import CourseDetails from "../pages/public/CourseDetails";
import Leaderboard from "../pages/public/Leaderboard";
import Roadmaps from "../pages/public/Roadmaps";
import RoadmapDetails from "../pages/public/RoadmapDetails";
import Notes from "../pages/public/Notes";
import NoteDetails from "../pages/public/NoteDetails";
import Tutorials from "../pages/public/Tutorials";
import TutorialDetails from "../pages/public/TutorialDetails";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import UserDashboard from "../pages/user/UserDashboard";
import UserCourses from "../pages/user/UserCourses";
import UserMissions from "../pages/user/UserMissions";
import UserRewards from "../pages/user/UserRewards";
import UserProfile from "../pages/user/UserProfile";

import Problems from "../pages/public/Problems";
import SolveProblem from "../pages/public/SolveProblem";
import Quiz from "../pages/public/Quiz";
import QuizPlay from "../pages/public/QuizPlay";

function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:id" element={<CourseDetails />} />
                <Route path="/roadmaps" element={<Roadmaps />} />
                <Route path="/roadmaps/:id" element={<RoadmapDetails />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/notes/:id" element={<NoteDetails />} />
                <Route path="/tutorials" element={<Tutorials />} />
                <Route path="/tutorials/:id" element={<TutorialDetails />} />
                <Route path="/leaderboard" element={<Leaderboard />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            ><Route
                    path="admin/problems"
                    element={
                        <ProtectedRoute role="admin">
                            <AdminProblems />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="admin/create-problem"
                    element={
                        <ProtectedRoute role="admin">
                            <CreateProblem />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="admin/edit-problem/:id"
                    element={
                        <ProtectedRoute role="admin">
                            <EditProblem />
                        </ProtectedRoute>
                    }
                />

                <Route index element={<UserDashboard />} />
                <Route path="courses" element={<UserCourses />} />
                <Route path="missions" element={<UserMissions />} />
                <Route path="rewards" element={<UserRewards />} />
                <Route path="profile" element={<UserProfile />} />

                <Route path="problems" element={<Problems />} />
                <Route path="solve/:id" element={<SolveProblem />} />
                <Route path="quiz" element={<Quiz />} />
                <Route path="quiz/:id" element={<QuizPlay />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;