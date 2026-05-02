import { Link } from "react-router-dom";

function ResetPassword() {
    return (
        <div className="mx-auto max-w-md px-4 py-20">
            <div className="rounded-3xl border border-theme bg-soft p-6 md:p-8">

                <h1 className="text-2xl font-black text-main">
                    Reset Password
                </h1>

                <p className="mt-2 text-sm text-muted">
                    Create a new password for your account.
                </p>

                <form className="mt-6 space-y-4">

                    <div>
                        <label className="text-sm text-muted">New Password</label>
                        <input
                            type="password"
                            placeholder="New password"
                            className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-muted">Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm password"
                            className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none focus:border-blue-500"
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full rounded-xl bg-blue-600 py-3 text-white hover:bg-blue-500"
                    >
                        Reset Password
                    </button>

                </form>

                <p className="mt-5 text-center text-sm text-muted">
                    Back to{" "}
                    <Link to="/login" className="text-blue-400">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default ResetPassword;