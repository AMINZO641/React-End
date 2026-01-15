import React from "react";

const About = () => {
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-6">
            CIVIC <p className="text-green-600 tracking-wider">NOTICE</p>
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Civic Notice is a trusted platform built to share
            verified notices, public awareness, and community updates — all in
            one accessible place.
          </p>
        </div>
      </section>

      {/* WHY IMPORTANT */}
      <section className="py-24 bg-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-14">
            Why This Platform Matters
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Prevents misinformation",
              "Centralized announcements",
              "Improves public awareness",
              "Connects trusted sources",
            ].map((text, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-sm
                hover:shadow-lg hover:-translate-y-1 transition"
              >
                <p className="font-medium text-center">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-14">
            Meet the Team
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <Founder
              name="Mudevedy"
              role="Technical Lead"
              img="https://tse1.mm.bing.net/th/id/OIP.rQvC0dYGn6jH63u5a9T7bgHaIq"
            />
            <Founder
              name="Amin Siyat"
              role="CEO"
              img="https://tse3.mm.bing.net/th/id/OIP.qgdVo9JUdQDukFlv9rQdsQHaHa"
            />
            <Founder
              name="Mahir Abshir"
              role="Coordinator"
              img="https://th.bing.com/th?id=OIF.V%2b0z4Ny3zbHHdi5YZRIYqg"
            />
            <Founder
              name="Ms. Rahema"
              role="Manager"
              img="https://somalipublicagenda.org/wp-content/uploads/2024/07/Hibaq-My-reflection-on-a-three-month-internship-at-Somali-Public-Agenda.png"
            />
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="bg-gray-200 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-14">
            Organizations We Work With
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {["🌐 NGOs", "🏛️ Local Authorities", "🩺 Health Groups", "🎯 Youth Programs"].map(
              (org, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 text-center
                  shadow-sm hover:shadow-md transition"
                >
                  <p className="font-medium">{org}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* INFO */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <InfoCard
            title="Founded"
            text="Established in 2025 to improve information access and public awareness."
          />
          <InfoCard
            title="Location"
            text="Operating within local communities with plans to expand nationally."
          />
        </div>
      </section>

      {/* MAP */}
      <section className="pb-24">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Location
        </h2>
        <div className="max-w-4xl mx-auto px-6">
          <img
            src="https://media.cnn.com/api/v1/images/stellar/prod/150402010757-map-kenya-garissa.jpg"
            alt="Map"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>
    </>
  );
};

const Founder = ({ name, role, img }) => (
  <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition">
    <img
      src={img}
      alt={name}
      className="w-28 h-28 mx-auto rounded-full object-cover mb-4"
    />
    <h3 className="font-semibold">{name}</h3>
    <p className="text-sm text-gray-600">{role}</p>
  </div>
);

const InfoCard = ({ title, text }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm">
    <h3 className="font-semibold mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{text}</p>
  </div>
);

export default About;
