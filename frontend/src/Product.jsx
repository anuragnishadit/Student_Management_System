import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FormControl, InputGroup, Table } from 'react-bootstrap';

function Product() {
    const [search, setSearch] = useState("");
    const [show, setShow] = useState(false);
    const [products, setProducts] = useState(() => {
        const savedProducts = localStorage.getItem("products");
        return savedProducts ? JSON.parse(savedProducts) : [];
    })
    const handleClose = () => {
        setShow(false);
        setFormData({
            name: "",
            price: "",
            description: "",
            discount: "",
            actual: "",
            quantity: "",
            remarks: ""
        });
        setEditId(null);
    }
    const handleShow = () => {
        setEditId(null);
        setFormData({
            name: "",
            price: "",
            description: "",
            discount: "",
            actual: "",
            quantity: "",
            remarks: ""
        });
        setShow(true);
    }
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        discount: "",
        actual: "",
        quantity: "",
        remarks: ""
    });
    useEffect(() => {
        localStorage.setItem("products", JSON.stringify(products));
    }, [products]);
    const [editId, setEditId] = useState(null);
    // OnChange
    const handleChange = (e) => {
        setFormData(
            {
                ...formData,
                [e.target.name]: e.target.value
            }
        )
    }
    //save and update client 
    const handleSave = () => {
        if (!formData.name || !formData.email || !formData.phone) {
            // alert("please fill all data");
        }
        //update
        if (editId !== null) {
            const updateProducts = products.map((product) =>
                product.id === editId ? {
                    ...product,
                    name: formData.name,
                    price: formData.price,
                    description: formData.description,
                    discount: formData.discount,
                    actual: formData.actual,
                    quantity: formData.quantity,
                    remarks: formData.remarks
                }
                    : product
            );
            setProducts(updateProducts);
            handleClose();
            return;
        }
        //add
        const newProducts = {
            id: Date.now(),
            name: formData.name,
            price: formData.price,
            description: formData.description,
            discount: formData.discount,
            actual: formData.actual,
            quantity: formData.quantity,
            remarks: formData.remarks
        };
        setProducts([...products, newProducts]);
        handleClose()
    }

    const handleEdit = (product) => {
        setEditId(product.id);
        setFormData({
            name: product.name,
            price: product.price,
            description: product.description,
            discount: product.discount,
            actual: product.actual,
            quantity: product.quantity,
            remarks: product.remarks
        });
        setShow(true);
    }
   

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure want to delete this data")
        if (!confirmDelete) {
            return
        }
        const updateProduct = products.filter(
            (product) => product.id !== id
        );
        setProducts(updateProduct);

    }


    //search
    const filterdata = products.filter((product) => {
        const searchText = search.toLowerCase();
        return (
            product.name.toLowerCase().includes(searchText) ||
            product.email.toLowerCase().includes(searchText) 

        )
    })
    return (
        <div style={{ marginTop: "20px", backgroundColor: "white", padding: "30px", borderRadius: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <h1>Products</h1>
                <InputGroup style={{ width: "200px", }}>
                    <FormControl type='text' placeholder='Search data' value={search} onChange={(e) => setSearch(e.target.value)}>
                    </FormControl>
                </InputGroup>
                <Button variant="primary" onClick={handleShow}>
                    Add Products
                </Button>
            </div>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Product_Name</th>
                        <th>Price</th>
                        <th>Description</th>
                        <th>Discount</th>
                        <th>Actual Price</th>
                        <th>Quantity</th>
                        <th>Remarks</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filterdata.length > 0 ? (
                        filterdata.map((product, index) => (
                            <tr key={product.id}>
                                <td>{index + 1}</td>
                                <td>{product.name}</td>
                                <td>{product.price}</td>
                                <td>{product.description}</td>
                                <td>{product.discount}</td>
                                <td>{parseInt(product.price *(1- product.discount/100))}</td>
                                <td>{product.quantity}</td>
                                <td>{product.remarks}</td>
                                
                                <td>
                                    <div style={{ display: "flex", gap: "5px" }}>
                                        {/* edit */}
                                        <Button variant="danger" size="m" onClick={() => handleEdit(product)}>
                                            Edit
                                        </Button>
                                        <Button variant="warning" size="m" onClick={() => handleDelete(product.id)}>
                                            Delete
                                        </Button>

                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={5} style={{ textAlign: "center", padding: "30px" }}>
                                {search ? "No client found" : "no data"}

                            </td>
                        </tr>

                    )}
                </tbody>
            </Table>


            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>

                    <Modal.Title>{editId ? "Edit Product " : "Add Product"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" >
                            <Form.Label>Product Name </Form.Label>
                            <Form.Control
                                type="text" name='name' value={formData.name} onChange={handleChange} autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" >
                            <Form.Label>Price</Form.Label>
                            <Form.Control
                                type="text" name='price'  value={formData.price} onChange={handleChange} />
                        </Form.Group>
                        <Form.Group className="mb-3" >
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                type="text" name='description' value={formData.description} onChange={handleChange} />
                        </Form.Group>
                        <Form.Group className="mb-3" >
                            <Form.Label>Discount</Form.Label>
                            <Form.Control
                                type="text" name='discount' value={formData.discount} onChange={handleChange} />
                        </Form.Group>
                        <Form.Group className="mb-3" >
                            <Form.Label>Actual Price</Form.Label>
                            <Form.Control
                                type="text" name='actual' value={(formData.price * formData.quantity) *(1-formData.discount/100)} onChange={handleChange} />
                        </Form.Group>
                        <Form.Group className="mb-3" >
                            <Form.Label>Quantity</Form.Label>
                            <Form.Control
                                type="text" name='quantity' value={formData.quantity} onChange={handleChange} />
                        </Form.Group>
                        <Form.Group className="mb-3" >
                            <Form.Label>Remarks</Form.Label>
                            <Form.Control
                                type="text" name='remarks' value={formData.remarks} onChange={handleChange} />
                        </Form.Group>


                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleSave}>
                        {editId !== null ? "Update Product" : "Save Product"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default Product;