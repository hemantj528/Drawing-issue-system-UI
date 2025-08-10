import axios from "axios";
import { useEffect, useState } from "react";
import { format } from 'date-fns';


function AddDrawing() {
    const [productName, setProductName] = useState();
    const [documentList, setDocumentList] = useState([]);
    const [currentPage, setCurrentPage] = useState(0); // zero-based
    const [totalPages, setTotalPages] = useState(0);
    const apiUrl = window.RUNTIME_CONFIG?.API_URL;


    useEffect(() => {
        getAllDocuments(currentPage)
        
    }, [currentPage])
    const getAllDocuments = async (currentPage) => {
        console.log(apiUrl);
        try {
            const response = await axios.get(`${apiUrl}/pdf/documents`, {
                params: {
                    productName: productName,
                    page: currentPage,
                    size: 5
                }
            });
            console.log(response);
            setDocumentList(response.data.content)
            setTotalPages(response.data.totalPages)

        } catch (error) {
            console.log(error)
        }
    };
    const handleSearch = async () => {
        try {
            const response = await axios.get(`${apiUrl}/pdf/documents/search`, {
                params: {
                    productName: productName,
                    page: 0,
                    size: 5
                }
            });
            console.log(response.data.content);
            setDocumentList(response.data.content)

        } catch (error) {
            console.log(error)
        }
    };
    const downloadPdf = async (url) => {
        try {
            const response = await axios.get(url, {
                responseType: 'blob', // MUST HAVE
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('jwtToken')}`,
                    Accept: 'application/pdf' // Optional but recommended
                }
            });

            const blob = new Blob([response.data], { type: 'application/pdf' });
            const downloadUrl = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = 'document.pdf'; // or use dynamic name
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(downloadUrl);
        } catch {
            window.alert("error in pdf download");
        }
    };
    return (<>
        <nav class="navbar bg-body-tertiary">
            <div class="container-fluid">
                <form class="d-flex" role="search">
                    <input class="form-control me-2" type="search" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="Search" aria-label="Search" />
                    <button class="btn btn-outline-success" type="button" onClick={handleSearch}>Search</button>
                </form>
            </div>
        </nav>
        <table className="styled-table" >
            <thead>
                <tr style={{textAlign: 'center'}}>
                    <th scope="col" >ProductName</th>
                    <th scope="col">Revison No</th>
                    <th scope="col">Uploaded Date</th>
                    <th scope="col">Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    documentList.map(data => (
                        <tr>
                            <td>{data.productNumber}</td>
                            <td>{data.revisionNo}</td>
                            <td>{format(new Date(data.uploadDate), 'dd MMM yyyy, hh:mm:ss a')}</td>
                            <td><button type="button" class="btn btn-success" onClick={() => downloadPdf(data.pdfUrl)}>Download</button></td>

                        </tr>
                    ))
                }  </tbody>
        </table>


        {/* Pagination Controls */}
        <div style={{ marginTop: "10px" }}>
            <button type="button" class="btn btn-light"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
                disabled={currentPage === 0}
            >
                Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
                <button type="button" class="btn btn-light"
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    style={{
                        fontWeight: currentPage === i ? "bold" : "normal",
                        margin: "0 3px",
                    }}
                >
                    {i + 1}
                </button>
            ))}

            <button type="button" class="btn btn-light"
                onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1))
                }
                disabled={currentPage === totalPages - 1}
            >
                Next
            </button>
        </div>

    </>
    );
}
export default AddDrawing;