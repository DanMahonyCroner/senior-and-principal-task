import Footer from "@/components/Layout/Footer";
import Header from "@/components/Layout/Header";
import "./App.css";
import AbsenceGrid from "./components/AbsenceGrid";

function App() {
	return (
		<>
			<title>Absence Report | Croner</title>
			<div className="flex min-h-screen flex-col">
				<Header />
				<main className="flex-1 py-12">
					<div className="container mx-auto">
						<h1>Absence Report</h1>
						<AbsenceGrid />
					</div>
				</main>
				<Footer />
			</div>
		</>
	);
}

export default App;
