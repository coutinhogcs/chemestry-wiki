
const GeneticPartsTable = () => {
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
                            <td><a href="https://parts.igem.org/Part:BBa_K4223006" className="target__table">BBa_K4223006</a></td>
                            <td>MBP Tag Protein</td>
                            <td>Tag</td>
                            <td className="description__td">The Maltose Binding Protein (MBP) tag protein is a gene encoded by the malE of E. coli K12. This tag can increase the solubility of overexpressed proteins in bacteria. The expression from fusioned proteins using this tag has high efficiency and easy purification.</td>
                        </tr>
                        <tr>
                            <td><a href="https://parts.igem.org/Part:BBa_K4611014" className="target__table">BBa_K4611014</a></td>
                            <td>T7 Promoter</td>
                            <td>Regulatory</td>
                            <td className="description__td">T7 promoter is a strong promoter with specific response from T7 RNA Polimerase. It's used to initiate transcription of genes of interest.</td>
                        </tr>
                        <tr>
                            <td><a href="https://parts.igem.org/Part:BBa_K3286004" className="target__table">BBa_K3286004</a></td>
                            <td>lac operator</td>
                            <td>Regulatory</td>
                            <td className="description__td">Lac operator of the lac operon from E. coli.</td>
                        </tr>
                        <tr>
                            <td><a href="https://parts.igem.org/Part:BBa_K3351001" className="target__table">BBa_K3351001</a></td>
                            <td>A ribosome binding site from pet28a plasmid</td>
                            <td>RBS</td>
                            <td className="description__td">The Ribosome binding site's (RBS) gene is suitable for general protein expression in E. coli, specially at pET-28a+ plasmid, and it's used to initiate protein translation</td>
                        </tr>
                        <tr>
                            <td><a href="https://parts.igem.org/Part:BBa_K3795002" target="_blank" className="target__table">BBa_K3795002</a></td>
                            <td>GPGPG linker</td>
                            <td>Protein Domain</td>
                            <td className="description__td">GPGPG linker is a rigid 5 amino acid glycine-proline used to join protein domains.</td>
                        </tr>
                        <tr>
                            <td><a href="https://parts.igem.org/Part:BBa_K4165066" className="target__table">BBa_K4165066</a></td>
                            <td>GSGSG linker</td>
                            <td>Protein Domain</td>
                            <td className="description__td">GSGSG linker is a flexible 5 amino acid Glycine-Serine used to join protein domains.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <h1 className="spreading__container__text">New parts</h1>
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
                            <td className="description__td">ChikME2's gene encodes a recombinant protein containing specific epitopes from Chikungunya virus, developed to detect anti-Chikungunya antibodies produced by immune response.</td>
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

export default GeneticPartsTable;