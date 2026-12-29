
import { useEffect, useState } from "react";

const API_URL = "https://recordly-backend.onrender.com/api/contacts";

function Heading() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [contacts, setContacts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // GET: Load all contacts from backend
  const fetchContacts = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load contacts");
      }

      const data = await response.json();
      setContacts(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Load contacts when the component opens
  useEffect(() => {
    fetchContacts();
  }, []);

  // Clear the form
  const clearForm = () => {
    setName("");
    setEmail("");
    setSelectedId(null);
  };

  // POST: Insert contact
  const handleInsert = async () => {
    if (!name.trim() || !email.trim()) {
      setMessage("Please enter name and email.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to insert contact");
      }

      await response.json();

      setMessage("Contact inserted successfully!");
      clearForm();
      await fetchContacts();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // PUT: Update contact
  const handleUpdate = async () => {
    if (selectedId === null) {
      setMessage("Please select a contact to update.");
      return;
    }

    if (!name.trim() || !email.trim()) {
      setMessage("Please enter name and email.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_URL}/${selectedId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update contact");
      }

      await response.json();

      setMessage("Contact updated successfully!");
      clearForm();
      await fetchContacts();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // DELETE: Delete contact
  const handleDelete = async () => {
    if (selectedId === null) {
      setMessage("Please select a contact to delete.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this contact?")) {
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_URL}/${selectedId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete contact");
      }

      setMessage("Contact deleted successfully!");
      clearForm();
      await fetchContacts();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Select a contact for update or delete
  const handleSelect = (contact) => {
    setSelectedId(contact.id);
    setName(contact.name);
    setEmail(contact.email);
    setMessage(`Contact ${contact.id} selected.`);
  };

  return (
    <div className="space-y-8">

      {/* CONTACT FORM */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/70">

        <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20a8 8 0 0 1 16 0"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Contact Details
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter the details for the contact you want to manage.
              </p>
            </div>
          </div>
        </div>

        <form
          className="space-y-6 p-6 sm:p-8"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-5 sm:grid-cols-2">

            {/* NAME INPUT */}
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Full name
              </span>

              <input
                type="text"
                name="name"
                placeholder="e.g. Alex Morgan"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
            </label>

            {/* EMAIL INPUT */}
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </span>

              <input
                type="email"
                name="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
            </label>
          </div>

          {/* SELECTED CONTACT */}
          {selectedId !== null && (
            <p className="text-sm font-medium text-indigo-600">
              Selected contact ID: {selectedId}
            </p>
          )}

          {/* ACTION BUTTONS */}
          <div className="border-t border-slate-100 pt-6">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Choose an action
            </p>

            <div className="grid gap-3 sm:grid-cols-3">

              <button
                type="button"
                onClick={handleInsert}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:opacity-50"
              >
                + Insert contact
              </button>

              <button
                type="button"
                onClick={handleUpdate}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 disabled:opacity-50"
              >
                Update
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-100 bg-rose-50/70 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
              >
                Delete
              </button>
            </div>

            <button
              type="button"
              onClick={clearForm}
              className="mt-4 text-sm font-medium text-slate-500 hover:text-slate-800"
            >
              Clear form / Cancel selection
            </button>

          </div>
        </form>

        {/* STATUS MESSAGE */}
        {message && (
          <div className="border-t border-slate-100 px-6 py-4 text-sm font-medium text-violet-700">
            {message}
          </div>
        )}
      </div>

      {/* CONTACT LIST */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Saved Contacts
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Contacts loaded from your backend.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700">
            {contacts.length} Contacts
          </span>
        </div>

        {contacts.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-slate-500">
            No contacts found. Insert your first contact!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Full Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {contacts.map((contact) => (
                  <tr
                    key={contact.id}
                    className={
                      selectedId === contact.id
                        ? "bg-violet-50"
                        : "hover:bg-slate-50"
                    }
                  >
                    <td className="px-6 py-4">{contact.id}</td>

                    <td className="px-6 py-4 font-medium text-slate-800">
                      {contact.name}
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {contact.email}
                    </td>

                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleSelect(contact)}
                        className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Heading;
