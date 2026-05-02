import { useEffect, useState } from "react";
import API_URL from "../../utils/api";
import { getMySubmissions } from "../../utils/submission";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

        const profileRes = await fetch(`${API_URL}/api/user/profile`, {
          headers: {
            Authorization: `Bearer ${storedUser.token}`,
          },
        });

        const profileData = await profileRes.json();
        setUser(profileData);

        const submissionData = await getMySubmissions();
        setSubmissions(submissionData);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  if (loading) return <div className="text-muted">Loading profile...</div>;

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
          PLAYER PROFILE
        </p>

        <h1 className="mt-3 text-2xl font-black text-main">Profile</h1>

        <p className="mt-2 text-muted">
          Manage your arena identity and view your submissions.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-theme bg-soft p-6 text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-blue-500/10 text-4xl">
            👤
          </div>

          <h2 className="mt-4 text-xl font-black text-main">
            {user?.name || "Arena Player"}
          </h2>

          <p className="mt-1 text-sm text-muted">
            Level {user?.level || 1} Coder
          </p>

          <div className="mt-5 grid gap-3">
            <div className="rounded-2xl border border-theme bg-card p-4">
              <p className="text-sm text-muted">XP</p>
              <h3 className="mt-1 text-2xl font-black text-blue-400">
                {user?.xp || 0}
              </h3>
            </div>

            <div className="rounded-2xl border border-theme bg-card p-4">
              <p className="text-sm text-muted">Coins</p>
              <h3 className="mt-1 text-2xl font-black text-yellow-400">
                {user?.coins || 0}
              </h3>
            </div>

            <div className="rounded-2xl border border-theme bg-card p-4">
              <p className="text-sm text-muted">Submissions</p>
              <h3 className="mt-1 text-2xl font-black text-green-400">
                {submissions.length}
              </h3>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-theme bg-soft p-6 lg:col-span-2">
          <h2 className="text-xl font-bold text-main">Account Details</h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm text-muted">Full Name</label>
              <input
                type="text"
                defaultValue={user?.name || ""}
                className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-muted">Email</label>
              <input
                type="email"
                defaultValue={user?.email || ""}
                className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-muted">Skill Track</label>
              <select className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none focus:border-blue-500">
                <option>Frontend Developer</option>
                <option>Backend Developer</option>
                <option>Full Stack Developer</option>
                <option>DSA Mastery</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-muted">Streak</label>
              <input
                type="text"
                readOnly
                value={`🔥 ${user?.streak || 0} days`}
                className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none"
              />
            </div>
          </div>

          <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500">
            Save Changes
          </button>
        </section>
      </div>

      <section className="mt-8 rounded-3xl border border-theme bg-soft p-6">
        <h2 className="text-xl font-bold text-main">My Submissions</h2>

        {submissions.length === 0 ? (
          <p className="mt-4 text-muted">No submissions yet.</p>
        ) : (
          <div className="mt-5 space-y-3">
            {submissions.map((submission) => (
              <div
                key={submission._id}
                className="grid gap-3 rounded-2xl border border-theme bg-card p-4 text-sm md:grid-cols-5"
              >
                <span className="text-muted">Problem #{submission.problemId}</span>

                <span
                  className={
                    submission.status === "Accepted"
                      ? "font-semibold text-green-400"
                      : "font-semibold text-red-400"
                  }
                >
                  {submission.status}
                </span>

                <span className="text-muted">{submission.language}</span>

                <span className="text-muted">
                  {new Date(submission.createdAt).toLocaleDateString()}
                </span>

                <span className="text-blue-400">
                  {new Date(submission.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default UserProfile;