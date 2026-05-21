"use client";

import {
  useEffect,
  useState,
} from "react";

import { supabase }
from "@/lib/supabase";

import {
  generateWhatsAppLink,
} from "@/lib/whatsapp";

import {
  generateReceipt,
} from "@/lib/pdf";

import {
  exportStudents,
} from "@/lib/export";

import ImageModal
from "@/components/ImageModal";

export default function DashboardPage() {

  const [students, setStudents] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const [selectedImage, setSelectedImage] =
    useState("");

  // AUTO REFRESH

  useEffect(() => {

    const auth =
      localStorage.getItem(
        "admin-auth"
      );

    if (!auth) {

      window.location.href =
        "/login";

      return;
    }

    fetchStudents();

    const interval =
      setInterval(() => {

        fetchStudents();

      }, 5000);

    return () =>
      clearInterval(interval);

  }, []);

  async function fetchStudents() {

    const { data } =
      await supabase
        .from("registrations")
        .select("*")
        .order(
          "created_at",
          {
            ascending: false,
          }
        );

    if (data) {
      setStudents(data);
    }

    setLoading(false);
  }

  async function verifyPayment(
    id: string
  ) {

    await supabase
      .from("registrations")
      .update({
        payment_status:
          "verified",
      })
      .eq("id", id);

    fetchStudents();
  }

  async function rejectPayment(
    id: string
  ) {

    await supabase
      .from("registrations")
      .update({
        payment_status:
          "rejected",
      })
      .eq("id", id);

    fetchStudents();
  }

  async function confirmSeat(
    id: string
  ) {

    await supabase
      .from("registrations")
      .update({
        registration_status:
          "confirmed",
      })
      .eq("id", id);

    fetchStudents();
  }

  function logout() {

    localStorage.removeItem(
      "admin-auth"
    );

    window.location.href =
      "/login";
  }

  // SEARCH + FILTER

  const filteredStudents =
    students.filter((student) => {

      const matchesSearch =
        student.full_name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        student.enrollment_number
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =
        filter === "all"
          ? true
          : student.payment_status ===
            filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  // IMAGE MODAL

  if (selectedImage) {

    return (
      <ImageModal
        image={selectedImage}
        onClose={() =>
          setSelectedImage("")
        }
      />
    );
  }

  // LOADING

  if (loading) {

    return (
      <main className="min-h-screen flex items-center justify-center">

        <h1 className="text-4xl gold-text font-black">
          Loading...
        </h1>

      </main>
    );
  }

  return (

    <main className="min-h-screen px-4 md:px-6 py-10">

      {/* TOP */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl md:text-5xl font-black gold-text">
            Admin Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            GTBIT Bus Service Management
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={() =>
              exportStudents(
                students
              )
            }
            className="bg-yellow-500 text-black px-6 py-3 rounded-xl font-bold"
          >
            Export Excel
          </button>

          <button
            onClick={logout}
            className="bg-red-600 px-6 py-3 rounded-xl font-bold"
          >
            Logout
          </button>

        </div>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">

        <div className="glass rounded-3xl p-6">

          <h2 className="text-5xl font-black gold-text">
            {students.length}
          </h2>

          <p className="mt-3">
            Total Registrations
          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <h2 className="text-5xl font-black text-green-400">
            {
              students.filter(
                (s) =>
                  s.payment_status ===
                  "verified"
              ).length
            }
          </h2>

          <p className="mt-3">
            Verified Payments
          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <h2 className="text-5xl font-black text-yellow-400">
            {
              students.filter(
                (s) =>
                  s.payment_status ===
                  "pending"
              ).length
            }
          </h2>

          <p className="mt-3">
            Pending Payments
          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <h2 className="text-5xl font-black text-blue-400">
            {56 - students.length}
          </h2>

          <p className="mt-3">
            Remaining Seats
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="flex flex-col lg:flex-row gap-5 mt-10">

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="flex-1 p-5 rounded-2xl bg-black/40 border border-yellow-500/20 outline-none"
        />

        <select
          value={filter}
          onChange={(e) =>
            setFilter(
              e.target.value
            )
          }
          className="p-5 rounded-2xl bg-black/40 border border-yellow-500/20 outline-none"
        >

          <option value="all">
            All Payments
          </option>

          <option value="verified">
            Verified
          </option>

          <option value="pending">
            Pending
          </option>

          <option value="rejected">
            Rejected
          </option>

        </select>

      </div>

      {/* STUDENTS */}

      <div className="grid gap-6 mt-10">

        {filteredStudents.map(
          (student) => (

            <div
              key={student.id}
              className="glass rounded-3xl p-6"
            >

              <div className="grid xl:grid-cols-3 gap-8">

                {/* DETAILS */}

                <div>

                  <h2 className="text-3xl font-black gold-text">
                    {student.full_name}
                  </h2>

                  <div className="space-y-3 mt-5 text-sm md:text-base">

                    <p>
                      <span className="font-bold">
                        Token:
                      </span>
                      {" "}
                      {student.token_id}
                    </p>

                    <p>
                      <span className="font-bold">
                        Enrollment:
                      </span>
                      {" "}
                      {
                        student.enrollment_number
                      }
                    </p>

                    <p>
                      <span className="font-bold">
                        WhatsApp:
                      </span>
                      {" "}
                      {
                        student.whatsapp_number
                      }
                    </p>

                    <p>
                      <span className="font-bold">
                        Payment:
                      </span>
                      {" "}
                      {
                        student.payment_status
                      }
                    </p>

                    <p>
                      <span className="font-bold">
                        Seat:
                      </span>
                      {" "}
                      {
                        student.registration_status
                      }
                    </p>

                  </div>

                </div>

                {/* IMAGES */}

                <div className="grid grid-cols-3 gap-3">

                  <div>

                    <img
                      src={
                        student.student_photo_url
                      }
                      onClick={() =>
                        setSelectedImage(
                          student.student_photo_url
                        )
                      }
                      className="w-full h-28 object-cover rounded-2xl cursor-pointer border border-yellow-500/20"
                    />

                    <p className="text-center mt-2 text-sm">
                      Student
                    </p>

                  </div>

                  <div>

                    <img
                      src={
                        student.id_card_photo_url
                      }
                      onClick={() =>
                        setSelectedImage(
                          student.id_card_photo_url
                        )
                      }
                      className="w-full h-28 object-cover rounded-2xl cursor-pointer border border-yellow-500/20"
                    />

                    <p className="text-center mt-2 text-sm">
                      ID Card
                    </p>

                  </div>

                  <div>

                    <img
                      src={
                        student.payment_screenshot_url
                      }
                      onClick={() =>
                        setSelectedImage(
                          student.payment_screenshot_url
                        )
                      }
                      className="w-full h-28 object-cover rounded-2xl cursor-pointer border border-yellow-500/20"
                    />

                    <p className="text-center mt-2 text-sm">
                      Payment
                    </p>

                  </div>

                </div>

                {/* ACTIONS */}

                <div className="flex flex-col gap-4">

                  <button
                    onClick={() =>
                      verifyPayment(
                        student.id
                      )
                    }
                    className="bg-green-600 py-3 rounded-xl font-bold"
                  >
                    Verify Payment
                  </button>

                  <button
                    onClick={() =>
                      rejectPayment(
                        student.id
                      )
                    }
                    className="bg-red-600 py-3 rounded-xl font-bold"
                  >
                    Reject Payment
                  </button>

                  <button
                    onClick={() =>
                      confirmSeat(
                        student.id
                      )
                    }
                    className="bg-blue-600 py-3 rounded-xl font-bold"
                  >
                    Confirm Seat
                  </button>

                  <button
                    onClick={() =>
                      generateReceipt(
                        student
                      )
                    }
                    className="bg-yellow-500 text-black py-3 rounded-xl font-bold"
                  >
                    Download PDF
                  </button>

                  <a
                    href={generateWhatsAppLink({
                      name:
                        student.full_name,

                      token:
                        student.token_id,

                      number:
                        student.whatsapp_number,
                    })}
                    target="_blank"
                    className="bg-green-500 py-3 rounded-xl text-center font-bold"
                  >
                    Send WhatsApp
                  </a>

                </div>

              </div>

            </div>

          )
        )}

      </div>

    </main>
  );
}