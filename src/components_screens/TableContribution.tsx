const TableContribution = () => {
    return (
        <>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Part</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-258nbcoc" target="_blank" className="target__table">BBa_258NBCOC</a></td>
                            <td>DME.1 Probe Protein</td>
                            <td>Coding</td>
                            <td className="description__td">DME1's gene encodes a recombinant protein containing specific epitopes derived from immunodominant regions from multiple Dengue virus serotypes, designed for use in precise diagnostic applications.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-25aw6g3c" target="_blank" className="target__table">BBa_25AW6G3C</a></td>
                            <td>DME.2 Probe Protein</td>
                            <td>Coding</td>
                            <td className="description__td">DME2's gene also encodes a recombinant protein containing specific epitopes from DENV. It was designed for use in Dengue disease diagnosis, being capable of detecting specific antibodies.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-25vnjrc2" target="_blank" className="target__table">BBa_25VNJRC2</a></td>
                            <td>ZME Probe Protein</td>
                            <td>Coding</td>
                            <td className="description__td">ZME is a gene that encodes a recombinant protein used to diagnose Zika. This protein can detect antibodies produced by immune response against ZIKV.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-2591an36" target="_blank" className="target__table">BBa_2591AN36</a></td>
                            <td>Panflavi</td>
                            <td>Coding</td>
                            <td className="description__td">Panflavi is a gene that encodes a multi-epitope protein containing specific epitopes from Chikungunya, Zika, and Dengue virus. It was developed to detect antibodies produced by immune response from patients infected with Arboviruses.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-25wry046" target="_blank" className="target__table">BBa_25WRY046</a></td>
                            <td>gggdegg linker</td>
                            <td>Protein Domain</td>
                            <td className="description__td">gggdegg linker is a 7 amino acid used for joining protein domains. The presence of glutamic and aspartic acids at this linker conferred stability to the proteins’ isoelectric points near 7.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-253zgpit" target="_blank" className="target__table">BBa_253ZGPIT</a></td>
                            <td>ChikME_1 Probe Protein</td>
                            <td>Coding</td>
                            <td className="description__td">ChikME1's gene encodes a multi-epitope protein containing specific epitopes from Chikungunya virus, developed for capturing anti-Chikungunya antibodies.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-25fu3e5f" target="_blank" className="target__table">BBa_25FU3E5F</a></td>
                            <td>ChikME_2 Probe Protein</td>
                            <td>Coding</td>
                            <td className="description__td">ChikME2’s gene encodes a recombinant protein containing specific epitopes from Chikungunya virus, developed to detect anti-Chikungunya antibodies produced by immune response.</td>
                        </tr>
                        <tr>
                            <td><a href="https://registry.igem.org/parts/bba-25sefpoq" target="_blank" className="target__table">BBa_25SEFPOQ</a></td>
                            <td>ChikME_3 Probe Protein</td>
                            <td>Coding</td>
                            <td className="description__td">ChikME3 is a gene that encodes a recombinant protein containing specific epitopes from CHIKV. This protein is intended to detect specific antibodies produced by immune response against this virus.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TableContribution;