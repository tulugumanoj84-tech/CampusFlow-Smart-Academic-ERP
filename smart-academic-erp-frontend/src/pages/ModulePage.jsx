
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Plus,
  Search,
  Download,
  Filter,
  Edit2,
  Trash2,
  RefreshCw,
  X,
  FileSpreadsheet
} from 'lucide-react';

import { moduleConfig, moduleAccess } from '../config/modules';
import {
  getRecords,
  saveRecord,
  deleteRecord
} from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Field({ field, value, onChange, editing }) {
  const common = {
    value: value ?? '',
    required: field.required && !(field.name === 'id' && !value),
    onChange: (e) => onChange(field.name, e.target.value),
    placeholder: `Enter ${field.label.toLowerCase()}`
  };

  if (field.name === 'id' && editing) {
    return (
      <label className="field-label">
        {field.label}
        <input {...common} readOnly />
      </label>
    );
  }

  if (field.type === 'select') {
    return (
      <label className="field-label">
        {field.label}
        <select {...common}>
          <option value="">Select {field.label}</option>
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (field.type === 'textarea') {
    return (
      <label className="field-label">
        {field.label}
        <textarea rows="3" {...common} />
      </label>
    );
  }

  return (
    <label className="field-label">
      {field.label}
      <input type={field.type || 'text'} {...common} />
    </label>
  );
}

export default function ModulePage() {
  const { module } = useParams();
  const { user } = useAuth();
  const { notify } = useToast();

  const role = user?.role;
  const config = moduleConfig[module];
  const allowed = moduleAccess[role]?.includes(module);

  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');

  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const showActions =
    role !== 'STUDENT' ||
    (role === 'STUDENT' && module === 'assignments');

  const load = async () => {
    setLoading(true);

    try {
      const data = await getRecords(role, module);
      setRows(Array.isArray(data) ? data : []);
    } catch (error) {
      setRows([]);
      notify(
        error.response?.data?.message ||
        error.message ||
        'Unable to load records.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (role && module && allowed) {
      setRows([]);
      load();
    }
  }, [role, module]);

  const filtered = useMemo(() => {
    return rows.filter((record) => {
      const matchesSearch = Object.values(record)
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchesStatus =
        status === 'All' ||
        String(record.status || '').toLowerCase() ===
          status.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [rows, query, status]);

  if (!config || !allowed) {
    return (
      <div className="panel access-panel">
        <h2>Module unavailable</h2>
        <p>This module is not enabled for your account role.</p>
      </div>
    );
  }

  const Icon = config.icon;

  const openNew = () => {
    setEditing(null);
    setForm({});
    setModal(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    setForm({ ...record });
    setModal(true);
  };

  const change = (name, value) => {
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const submit = async (event) => {
    event.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      await saveRecord(role, module, form);

      notify(
        `${config.singular} ${
          editing ? 'updated' : 'created'
        } successfully.`,
        'success'
      );

      setModal(false);
      setForm({});
      setEditing(null);

      await load();
    } catch (error) {
      notify(
        error.response?.data?.message ||
        error.message ||
        'Unable to save the record.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  const studentAction = async (record) => {
    if (module === 'fees') {
      notify(
        'Fee payments must be confirmed through an authorized payment process.',
        'info'
      );
      return;
    }

    if (module !== 'assignments') return;

    if (
      record.status === 'Submitted' ||
      record.status === 'Evaluated'
    ) {
      return;
    }

    try {
      const updatedRecord = {
        ...record,
        status: 'Submitted'
      };

      await saveRecord(role, module, updatedRecord);

      notify('Assignment submitted successfully.', 'success');

      await load();
    } catch (error) {
      notify(
        error.response?.data?.message ||
        error.message ||
        'Assignment submission failed.',
        'error'
      );
    }
  };

  const remove = async (record) => {
    if (!record.id) {
      notify('This record does not have a valid ID.', 'error');
      return;
    }

    const confirmed = window.confirm(
      `Delete ${
        record.name || record.title || record.id
      }? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await deleteRecord(role, module, record.id);

      notify('Record deleted successfully.', 'success');

      await load();
    } catch (error) {
      notify(
        error.response?.data?.message ||
        error.message ||
        'Unable to delete the record.',
        'error'
      );
    }
  };

  const exportCsv = () => {
    const columns = config.columns;

    const escapeCsv = (value) => {
      const safeValue = String(value ?? '').replace(/"/g, '""');
      return `"${safeValue}"`;
    };

    const lines = [
      columns.map(escapeCsv).join(','),
      ...filtered.map((record) =>
        columns.map((column) => escapeCsv(record[column])).join(',')
      )
    ];

    const blob = new Blob(
      [lines.join('\n')],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${module}-records.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="page-title-row">
        <div>
          <div className="module-kicker">
            <Icon size={16} />
            {config.title}
          </div>

          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>

        <div className="title-actions">
          <button className="outline-btn" onClick={exportCsv}>
            <Download size={16} />
            Export CSV
          </button>

          {role !== 'STUDENT' && (
            <button className="primary-btn" onClick={openNew}>
              <Plus size={17} />
              Add {config.singular}
            </button>
          )}
        </div>
      </div>

      <section className="panel records-panel">
        <div className="records-toolbar">
          <div className="record-count">
            <b>{filtered.length}</b>
            <span>records found</span>
          </div>

          <div className="table-filters">
            <div className="search-input">
              <Search size={16} />

              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search ${config.title.toLowerCase()}...`}
              />
            </div>

            <div className="select-filter">
              <Filter size={15} />

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Submitted">Submitted</option>
                <option value="Paid">Paid</option>
                <option value="Published">Published</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <button
              className="icon-btn"
              onClick={load}
              title="Refresh"
              disabled={loading}
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th key={column}>
                    {column
                      .replace(/([A-Z])/g, ' $1')
                      .replace(/^./, (letter) => letter.toUpperCase())}
                  </th>
                ))}

                {showActions && (
                  <th className="actions-head">Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={config.columns.length + (showActions ? 1 : 0)}>
                    <div className="empty-table">
                      <RefreshCw size={25} />
                      <b>Loading records...</b>
                    </div>
                  </td>
                </tr>
              ) : (
                <>
                  {filtered.map((record, index) => (
                    <tr key={record.id ?? index}>
                      {config.columns.map((column) => (
                        <td key={column}>
                          {[
                            'status',
                            'availability',
                            'priority'
                          ].includes(column) ? (
                            <span
                              className={`status-pill ${
                                String(record[column] || '')
                                  .toLowerCase()
                                  .replaceAll(' ', '-')
                              }`}
                            >
                              {record[column] || '—'}
                            </span>
                          ) : (
                            record[column] ?? '—'
                          )}
                        </td>
                      ))}

                      {showActions && (
                        <td>
                          <div className="row-actions">
                            {role === 'STUDENT' ? (
                              <button
                                className="action-text"
                                onClick={() => studentAction(record)}
                                disabled={
                                  record.status === 'Submitted' ||
                                  record.status === 'Evaluated'
                                }
                              >
                                {record.status === 'Submitted' ||
                                record.status === 'Evaluated'
                                  ? 'Submitted'
                                  : 'Submit'}
                              </button>
                            ) : (
                              <>
                                <button
                                  title="Edit"
                                  onClick={() => openEdit(record)}
                                >
                                  <Edit2 size={15} />
                                </button>

                                <button
                                  title="Delete"
                                  onClick={() => remove(record)}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td
                        colSpan={
                          config.columns.length + (showActions ? 1 : 0)
                        }
                      >
                        <div className="empty-table">
                          <FileSpreadsheet size={25} />
                          <b>No records found</b>
                          <span>
                            {rows.length === 0
                              ? 'No records are available in the database.'
                              : 'Try changing your search or filters.'}
                          </span>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            Showing {filtered.length} of {rows.length} records
          </span>
          <span>{loading ? 'Loading...' : 'Database records'}</span>
        </div>
      </section>

      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setModal(false)
          }
        >
          <form className="record-modal" onSubmit={submit}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">
                  {editing ? 'UPDATE RECORD' : 'NEW RECORD'}
                </span>

                <h2>
                  {editing ? 'Edit' : 'Add'} {config.singular}
                </h2>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setModal(false)}
                aria-label="Close form"
              >
                <X />
              </button>
            </div>

            <div className="form-grid">
              {config.fields.map((field) => (
                <Field
                  key={field.name}
                  field={field}
                  value={form[field.name]}
                  onChange={change}
                  editing={Boolean(editing)}
                />
              ))}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="outline-btn"
                onClick={() => setModal(false)}
                disabled={busy}
              >
                Cancel
              </button>

              <button className="primary-btn" disabled={busy}>
                {busy
                  ? 'Saving...'
                  : editing
                    ? 'Save changes'
                    : `Create ${config.singular}`}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
