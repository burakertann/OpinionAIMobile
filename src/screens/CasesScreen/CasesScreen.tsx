import React, { useMemo } from 'react';
import { View } from 'react-native';

import ScreenWrapper from '../../components/common/ScreenWrapper';
import CasesHeader from '../../components/cases/CasesHeader';
import CasesList from '../../components/cases/CasesList';

// Hooks & Logic
import { useCasesLogic } from '../../hooks/useCasesLogic';
import { createCasesStyles } from '../../styles/cases.styles';

/**
 * CasesScreen - Case management interface
 * 
 * Modüler yapı:
 * - Logic: useCasesLogic hook  
 * - Components: cases/ klasöründe
 * - Constants: cases.constants.ts
 * - API: cases.api.ts
 * 
 * Features:
 * - Search & Filter ✅
 * - Empty states ✅
 * - Analytics ready ✅
 * - Backend ready ✅
 */
export default function CasesScreen() {
    // Tüm cases logic'i hook'tan gelir
    const casesLogic = useCasesLogic();
    
    // Responsive styles oluştur
    const styles = useMemo(() => createCasesStyles(casesLogic.scale), [casesLogic.scale]);

    return (
        <ScreenWrapper bgColor="#FFFFFF">
            <View style={styles.container}>
                {/* Header: Başlık, arama ve filtreler */}
                <CasesHeader
                    title="Vakalarım"
                    searchQuery={casesLogic.filterState.searchQuery}
                    onSearchChange={casesLogic.updateSearch}
                    selectedFilter={casesLogic.filterState.selectedFilter}
                    onFilterChange={casesLogic.updateFilter}
                    filterOptions={casesLogic.filterOptions}
                    styles={styles}
                />
                
                {/* Cases List: Vaka kartları veya empty state */}
                <CasesList
                    cases={casesLogic.cases}
                    isEmpty={casesLogic.isEmpty}
                    hasNoData={casesLogic.hasNoData}
                    onCasePress={casesLogic.handleCasePress}
                    listConfig={casesLogic.listConfig}
                    emptyState={casesLogic.emptyState}
                    styles={styles}
                />
            </View>
        </ScreenWrapper>
    );
}