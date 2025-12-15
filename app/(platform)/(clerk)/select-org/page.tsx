import { OrganizationList } from "@clerk/nextjs"

const SelectOrgPage = () => {
    return (
        <OrganizationList 
            afterCreateOrganizationUrl={"/organization/:id"}
            afterSelectOrganizationUrl={"/organization/:id"}
            hidePersonal
        />
    )
}
export default SelectOrgPage