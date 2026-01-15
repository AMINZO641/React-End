import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              CIVIC <h4 className="text-green-600 text-sm tracking-wider">NOTICE</h4>
            </h1>

            <p className="text-gray-600 text-lg">
              A centralized platform for sharing community announcements,
              awareness messages, and important updates.
            </p>

            <p className="text-gray-500">
              Built to solve small but impactful community problems using
              modern frontend tools and a simple backend.
            </p>

            <Link
              to="/about"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl
                         hover:bg-blue-700 transition"
            >
              GET HELP
            </Link>
          </div>

         <img
         src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlXzW6vuFwbSY_keZSZazZa1H3T3rNWhQ4BA&s"
         alt="Team"
         className="w-full max-w-md mx-auto"
        />
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-gray-200 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-14">
            What This Platform Offers
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <Feature
              title="Centralized Notices"
              img="https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
              desc="All community announcements published in one trusted place."
            />
           <Feature
              title="Awareness Sharing"
              img="https://cdn-icons-png.flaticon.com/512/786/786432.png"
              desc="Spread awareness about health, safety, education, and more."
           />
            <Feature
              title="Admin Controlled"
              img="https://cdn-icons-png.flaticon.com/512/2920/2920277.png"
              desc="Only authorized admins can manage notices for accuracy."
            />
            <Feature
              title="Live Auto Refresh"
              img="https://cdn-icons-png.flaticon.com/512/727/727399.png"
              desc="Users always see the latest updates without reloading."
            />
            <Feature
              title="Simple & Accessible"
              img="https://cdn-icons-png.flaticon.com/512/1006/1006771.png"
              desc="Easy to use on any device for everyone in the community."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Stay informed. Stay connected.
        </h3>
        <Link
          to="/notices"
          className="inline-block bg-blue-600 text-white px-10 py-3 rounded-xl
                     hover:bg-blue-700 transition"
        >
          View Latest Notices
        </Link>
      </section>
    </>
  );
};

const Feature = ({ title, img, desc }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
    <img src={img} alt="" className="h-14 mb-4" />
    <h3 className="font-semibold text-lg mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{desc}</p>
  </div>
);

export default Home;
