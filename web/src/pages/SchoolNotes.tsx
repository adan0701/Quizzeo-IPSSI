import Badge from "../components/Badge";
import PageTitle from "../components/PageTitle";
import PurpleButton from "../components/PurpleButton";
import StatCard from "../components/StatCard";
import Table from "../components/Table";

const SchoolNotes = () => {
  return (
    <>
    <div className="flex items-center justify-between p-4 sm:p-8 lg:p-16">
        <Badge name="Terminé"/>
    </div>
    <div className="flex space-x-4 items-center justify-between p-4 sm:p-8 lg:p-16">
        <PageTitle name="Les bases de PHP" description="Notes des élèves"/>
        <PurpleButton name="Retour à mes quiz" onClick={() => {}}/>
    </div>  
    <div className="flex flex-col gap-4 p-4 sm:p-8 lg:p-16">

      <div className="gap-4 grid grid-cols-3 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard name="Nombre d'élèves" value={30} />
        <StatCard name="Nombre de quiz" value={5} />
        <StatCard name="Nombre de questions" value={25} />
    
      </div>
            <Table columns={["Élève", "Score", "Date"]} rows={[]} />
    </div>

</>
  );
};

export default SchoolNotes;
