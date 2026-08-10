import {
  Search,
  CalendarDays,
  Users,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock3,
  Filter,
  Phone,
  Eye,
} from "lucide-react";
import Link from "next/link";

interface Booking {
  id: number;
  name: string;
  phone: string;
  persons: string;
  date: string;
  time: string;
  message: string;
  status: string;
}

interface Props {
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  selectedDate: string;
  setSelectedDate: React.Dispatch<React.SetStateAction<string>>;
  statusFilter: string;
  setStatusFilter: React.Dispatch<React.SetStateAction<string>>;
}

export default function ReservationTable({
  bookings,
  setBookings,
  search,
  setSearch,
  selectedDate,
  setSelectedDate,
  statusFilter,
  setStatusFilter,
}: Props) {
  //filter booking
  const filteredBookings = (bookings || []).filter((booking) => {
    const matchesSearch =
      booking.name.toLowerCase().includes(search.toLowerCase()) ||
      booking.phone.includes(search);

    const matchesDate = selectedDate === "" || booking.date === selectedDate;

    const matchesStatus =
      statusFilter === "All" || booking.status === statusFilter;

    return matchesSearch && matchesDate && matchesStatus;
  });

  //update Status
  const updateStatus = async (id: number, status: string) => {
    const response = await fetch("/api/booking-status", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        status,
      }),
    });
    const result = await response.json();
    if (result.success) {
      alert(result.message);

      window.location.reload();
    }
  };

  //delete reservation
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this reservation?",
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/bookings", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (data.success) {
        // alert("Reservation deleted successfully");
        // window.location.reload();
        if (data.success) {
          setBookings((prev) => prev.filter((booking) => booking.id !== id));

          alert("Reservation deleted successfully");
        }
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <section className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden mt-8">
      <div className=" overflow-x-auto ">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 p-8 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Reservation Management
            </h1>

            <p className="text-slate-500 mt-2">
              Manage customer bookings, approvals and cancellations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-amber-100 text-amber-700 px-5 py-3 rounded-xl text-center">
              <p className="text-xs uppercase font-medium">Total</p>

              <h2 className="text-2xl font-bold">{bookings.length}</h2>
            </div>
          </div>
        </div>

        {/* //search button */}

        <div className="bg-slate-50 border-b border-slate-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Search */}

            <div className="relative">
              <Search
                className="absolute left-4 top-4 text-slate-400"
                size={18}
              />

              <input
                type="text"
                placeholder="Search customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none"
              />
            </div>

            {/* Date */}

            <div className="relative">
              <CalendarDays
                className="absolute left-4 top-4 text-slate-400"
                size={18}
              />

              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none"
              />
            </div>

            {/* Status */}

            <div className="relative">
              <Filter
                className="absolute left-4 top-4 text-slate-400"
                size={18}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none"
              >
                <option>All</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <table className="w-full text-left text-white border border-slate-200">
          <thead className=" bg-slate-100 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                Phone
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">
                Guests
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">
                Date
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">
                Time
              </th>

              <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                Message
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">
                Status
              </th>

              <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {/* divide-y divide-gray-800 */}
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking, index) => (
                <tr
                  key={booking.id}
                  className="border-b border-slate-100 hover:bg-amber-50 transition-all duration-300"
                >
                  {/* //  Customer */}
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-bold
      ${
        index % 6 === 0
          ? "bg-blue-500"
          : index % 6 === 1
            ? "bg-emerald-500"
            : index % 6 === 2
              ? "bg-orange-500"
              : index % 6 === 3
                ? "bg-pink-500"
                : index % 6 === 4
                  ? "bg-violet-500"
                  : "bg-cyan-500"
      }`}
                      >
                        {booking.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-800  whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px]">
                          {booking.name}
                        </h3>
                      </div>
                    </div>
                  </td>
                  {/* // Phone */}
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone size={16} />
                      <a
                        href={`tel:${booking.phone}`}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {booking.phone}
                      </a>
                      {/* className="text-blue-500" />
    <span>{booking.phone}</span> */}
                    </div>
                  </td>
                  {/* Guests */}
                  <td className="px-4 py-2 text-center">
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-full">
                      <Users size={15} />

                      <span className="font-semibold">{booking.persons}</span>
                    </div>
                  </td>
                  {/* Date */}
                  <td className="px-4 py-2 text-gray-300  whitespace-nowrap">
                    {new Date(booking.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  {/* Time */}
                  <td className="px-4 py-2 text-center font-medium text-slate-700 ">
                    {booking.time}
                  </td>
                  {/* Message */}
                  <td className="px-4 py-2 max-w-[220px]">
                    <p className="truncate text-slate-600">
                      {booking.message || "-"}
                    </p>
                  </td>
                  {/* Status */}
                  <td className="px-4 py-2 text-center">
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium

${
  booking.status === "Approved"
    ? "bg-green-100 text-green-700"
    : booking.status === "Cancelled"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700"
}`}
                    >
                      {booking.status === "Pending" && <Clock3 size={14} />}

                      {booking.status === "Approved" && (
                        <CheckCircle2 size={14} />
                      )}

                      {booking.status === "Cancelled" && <XCircle size={14} />}

                      {booking.status}
                    </span>
                  </td>
                  {/* Actions */}
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      {/* Approve & Cancel buttons only for Pending */}
                      {booking.status === "Pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(booking.id, "Approved")}
                            className="bg-green-100 hover:bg-green-200 p-2 rounded-lg"
                          >
                            <CheckCircle2
                              className="text-green-600"
                              size={18}
                            />
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(booking.id, "Cancelled")
                            }
                            className="bg-red-100 hover:bg-red-200 p-2 rounded-lg"
                          >
                            <XCircle className="text-red-600" size={18} />
                          </button>
                        </>
                      )}

                      {/* View button for all statuses */}
                      <Link
                        href={`/admin/reservations/${booking.id}`}
                        className="bg-blue-100 hover:bg-blue-200 p-2 rounded-lg transition"
                      >
                        <Eye className="text-blue-600" size={18} />
                      </Link>

                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="bg-gray-100 hover:bg-red-100 p-2 rounded-lg"
                      >
                        <Trash2 className="text-red-600" size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="py-16">
                  <div className="flex flex-col items-center justify-center">
                    <CalendarDays size={60} className="text-slate-300 mb-4" />

                    <h3 className="text-2xl font-bold text-slate-700">
                      No Reservations Found
                    </h3>

                    <p className="text-slate-500 mt-2">
                      No bookings match your current search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
