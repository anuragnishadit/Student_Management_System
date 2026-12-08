
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FormControl, InputGroup, Table } from 'react-bootstrap';

function Courses() {

    const [search, setSearch] = useState("");
    const [show, setShow] = useState(false);

    const [courses, setCourses] = useState(() => {
        const savedCourses = localStorage.getItem("courses");
        return savedCourses ? JSON.parse(savedCourses) : [];
    });

    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        coursesname: "",
        coursesduration: "",
        coursesfee: ""
    });

    // Save data in localStorage
    useEffect(() => {
        localStorage.setItem("courses", JSON.stringify(courses));
    }, [courses]);

    // Close Modal
    const handleClose = () => {
        setShow(false);

        setFormData({
            coursesname: "",
            coursesduration: "",
            coursesfee: ""
        });

        setEditId(null);
    };

    // Open Modal
    const handleShow = () => {
        setEditId(null);

        setFormData({
            coursesname: "",
            coursesduration: "",
            coursesfee: ""
        });

        setShow(true);
    };

    // Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Save / Update
    const handleSave = () => {

        // Validation
        if (
            !formData.coursesname.trim() ||
            !formData.coursesduration.trim() ||
            !formData.coursesfee.trim()
        ) {
            alert("Please fill all data");
            return;
        }

        // Update Course
        if (editId !== null) {

            const updateCourses = courses.map((course) =>
                course.id === editId
                    ? {
                        ...course,
                        coursesname: formData.coursesname,
                        coursesduration: formData.coursesduration,
                        coursesfee: formData.coursesfee
                    }
                    : course
            );

            setCourses(updateCourses);
            handleClose();
            return;
        }

        // Add New Course
        const newCourses = {
            id: Date.now(),
            coursesname: formData.coursesname,
            coursesduration: formData.coursesduration,
            coursesfee: formData.coursesfee
        };

        setCourses([...courses, newCourses]);

        handleClose();
    };

    // Edit Course
    const handleEdit = (course) => {

        setEditId(course.id);

        setFormData({
            coursesname: course.coursesname,
            coursesduration: course.coursesduration,
            coursesfee: course.coursesfee
        });

        setShow(true);
    };

    // Delete Course
    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this data?"
        );

        if (!confirmDelete) {
            return;
        }

        const updateCourses = courses.filter(
            (course) => course.id !== id
        );

        setCourses(updateCourses);
    };

    // Search Course
    const filterdata = courses.filter((course) => {

        const searchText = search.toLowerCase();

        return (
            course.coursesname.toLowerCase().includes(searchText) ||
            course.coursesduration.toLowerCase().includes(searchText) ||
            String(course.coursesfee).toLowerCase().includes(searchText)
        );
    });

    return (

        <div style={{
            marginTop: "20px",
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "12px"
        }}>

            {/* Search + Add */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px"
            }}>

                <h1>Courses</h1>

                <InputGroup style={{ width: "200px" }}>
                    <FormControl
                        type="text"
                        placeholder="Search data"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </InputGroup>

                <Button variant="primary" onClick={handleShow}>
                    Add Courses
                </Button>

            </div>

            {/* Table */}
            <Table striped bordered hover>

                <thead>
                    <tr>
                        <th>Course Name</th>
                        <th>Course Duration</th>
                        <th>Course Fees</th>
                        <th style={{ width: "180px" }}>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {filterdata.length > 0 ? (

                        filterdata.map((course) => (

                            <tr key={course.id}>

                                <td>{course.coursesname}</td>

                                <td>{course.coursesduration}</td>

                                <td>{course.coursesfee}</td>

                                <td>
                                    <div style={{
                                        display: "flex",
                                        gap: "5px"
                                    }}>

                                        <Button
                                            variant="success"
                                            size="sm"
                                            onClick={() => handleEdit(course)}
                                        >
                                            Edit
                                        </Button>

                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => handleDelete(course.id)}
                                        >
                                            Delete
                                        </Button>

                                    </div>
                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>
                            <td
                                colSpan={4}
                                style={{
                                    textAlign: "center",
                                    padding: "30px"
                                }}
                            >
                                {search ? "No courses found" : "No data"}
                            </td>
                        </tr>

                    )}

                </tbody>

            </Table>

            {/* Modal */}
            <Modal show={show} onHide={handleClose}>

                <Modal.Header closeButton>
                    <Modal.Title>
                        {editId !== null ? "Edit Courses" : "Add Courses"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    <Form>

                        {/* Course Name */}
                        <Form.Group className="mb-3">

                            <Form.Label>Course Name</Form.Label>

                            <Form.Control
                                type="text"
                                name="coursesname"
                                placeholder="Enter course name"
                                value={formData.coursesname}
                                onChange={handleChange}
                                autoFocus
                            />

                        </Form.Group>

                        {/* Course Duration */}
                        <Form.Group className="mb-3">

                            <Form.Label>Course Duration</Form.Label>

                            <Form.Control
                                type="text"
                                name="coursesduration"
                                placeholder="Enter course duration"
                                value={formData.coursesduration}
                                onChange={handleChange}
                            />

                        </Form.Group>

                        {/* Course Fees */}
                        <Form.Group className="mb-3">

                            <Form.Label>Course Fees</Form.Label>

                            <Form.Control
                                type="number"
                                name="coursesfee"
                                placeholder="Enter course fees"
                                value={formData.coursesfee}
                                onChange={handleChange}
                            />

                        </Form.Group>

                    </Form>

                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={handleClose}
                    >
                        Close
                    </Button>

                    <Button
                        variant="primary"
                        onClick={handleSave}
                    >
                        {editId !== null ? "Update Courses" : "Save Courses"}
                    </Button>

                </Modal.Footer>

            </Modal>

        </div>
    );
}

export default Courses;
